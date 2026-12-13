/* GA4/GTM data-layer contract. No production property or container is supplied. */
(() => {
  'use strict';

  window.dataLayer = window.dataLayer || [];

  // 1. Attribution: accept only reviewed campaign values, never arbitrary PII.
  const query = new URLSearchParams(location.search);
  const allowed = {
    utm_source: ['google', 'bing', 'linkedin', 'facebook', 'instagram', 'newsletter', 'partner'],
    utm_medium: ['organic', 'cpc', 'email', 'social', 'referral', 'paid_social'],
    utm_campaign: ['managed_ai_support', 'brand', 'launch', 'interview_test'],
    utm_content: ['hero', 'footer', 'deployment', 'text_ad', 'demo'],
    utm_term: ['managed ai customer support', 'ai customer support services', 'whatsapp ai support']
  };

  const attr = Object.fromEntries(
    Object.entries(allowed).map(([key, values]) => {
      const value = (query.get(key) || '').toLowerCase();
      return [key, values.includes(value) ? value : '(not set)'];
    })
  );

  let ref = 'direct';
  try {
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) ref = 'internal';
    else if (/(^|\.)google\.[a-z.]+$/.test(host)) ref = 'google';
    else if (/(^|\.)bing\.com$/.test(host)) ref = 'bing';
    else ref = 'other_referral';
  } catch (_) {
    // A missing or invalid referrer remains classified as direct.
  }

  const inferred = attr.utm_medium !== '(not set)'
    ? attr.utm_medium
    : ['google', 'bing'].includes(ref) ? 'organic_candidate' : ref;

  // 2. Shared event context: send a consistent payload for every interaction.
  const base = {
    page_path: location.pathname,
    page_category: 'solution',
    selected_solution: 'managed_ai_customer_support',
    selected_integration: 'not_selected',
    landing_page_path: location.pathname,
    referrer_category: ref,
    attribution_hint: inferred,
    ...attr
  };

  // Reset event fields so GTM cannot accidentally reuse stale values.
  const eventFields = {
    cta_name: null,
    cta_location: null,
    conversion_status: null,
    demo_stage: null,
    channel: null,
    faq_id: null,
    percent_scrolled: null,
    error_type: null
  };

  function emit(event, params = {}) {
    window.dataLayer.push({ ...base, ...eventFields, ...params, event });
  }

  // Calendly expects camelCase UTM keys. Omit unknown campaign values.
  function bookingAttribution() {
    const map = {
      utm_source: 'utmSource',
      utm_medium: 'utmMedium',
      utm_campaign: 'utmCampaign',
      utm_content: 'utmContent',
      utm_term: 'utmTerm'
    };
    return Object.fromEntries(
      Object.entries(attr)
        .filter(([, value]) => value !== '(not set)')
        .map(([key, value]) => [map[key], value])
    );
  }

  const locations = ['header', 'hero', 'deployment', 'comparison', 'experience', 'final', 'footer', 'booking_dialog'];
  const actions = ['booking', 'callback', 'demo', 'demo_section', 'social', 'pricing'];
  const recorded = new Set();

  // 3. Confirmed lead adapter: use only after a trusted provider success callback.
  // Provider identifiers are held in memory for deduplication, not sent to GA4.
  function confirmed(kind, id, locationName = 'booking_dialog') {
    const leadEvents = ['book_deployment_review', 'request_phone_callback', 'booking_completed_unclassified'];
    if (!leadEvents.includes(kind) || typeof id !== 'string' || !id || recorded.has(kind + ':' + id)) {
      return false;
    }
    recorded.add(kind + ':' + id);
    emit(kind, {
      cta_location: locations.includes(locationName) ? locationName : 'booking_dialog',
      conversion_status: 'confirmed'
    });
    return true;
  }

  window.SMTracking = Object.freeze({ confirmed, bookingAttribution });

  // 4. CTA intent: clicking a link does not prove a booking or callback succeeded.
  document.addEventListener('click', event => {
    const element = event.target.closest('[data-action]');
    if (!element) return;
    const action = element.dataset.action;
    if (!actions.includes(action)) return;

    const loc = locations.includes(element.dataset.location) ? element.dataset.location : 'experience';
    emit('cta_click', { cta_name: action, cta_location: loc });

    if (action === 'demo') {
      emit('start_live_ai_demo', { cta_location: loc, demo_stage: 'outbound_launch', conversion_status: 'intent' });
    }
    if (action === 'callback') {
      emit('callback_handoff', { cta_location: loc, conversion_status: 'intent' });
    }
    if (action === 'social') {
      emit('whatsapp_or_social_chat_click', { cta_location: loc, channel: element.dataset.channel === 'whatsapp' ? 'whatsapp' : 'other_social' });
    }
  }, true);

  // 5. Engagement: native FAQ expansion and once-per-page scroll milestones.
  document.querySelectorAll('.mg-faq-list details').forEach((element, index) => {
    element.addEventListener('toggle', () => {
      if (element.open) emit('faq_expand', { faq_id: 'faq_' + (index + 1) });
    });
  });

  const scroll = new Set();
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (max <= 0) return;
    const pct = scrollY / max * 100;
    for (const threshold of [50, 90]) {
      if (pct >= threshold && !scroll.has(threshold)) {
        scroll.add(threshold);
        emit('content_scroll', { percent_scrolled: threshold });
      }
    }
  }, { passive: true });

  // Booking UI events are exposed separately from confirmed leads.
  window.SMPageEvents = Object.freeze({
    bookingOpen: loc => emit('booking_widget_open', { cta_location: loc }),
    bookingSelected: loc => emit('booking_slot_selected', { cta_location: loc }),
    bookingError: loc => emit('booking_widget_error', { cta_location: loc, error_type: 'widget_load' })
  });
})();
