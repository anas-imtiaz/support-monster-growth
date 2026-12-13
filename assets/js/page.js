/* Booking dialog: lazy Calendly loading, focus restoration and verified completion. */
(() => {
  'use strict';

  const toggle = document.getElementById('nav-hamburger');
  const dialog = document.getElementById('booking-dialog');
  const holder = document.getElementById('booking-frame');
  const status = document.getElementById('booking-status');
  const dedicated = document.documentElement.dataset.bookingVerified === 'true';

  let opener = null;
  let slotTracked = false;
  let sequence = 0;
  let loading = null;
  let locationName = 'booking_dialog';

  // Load the official scheduling widget only when a visitor opens the dialog.
  // Reuse a pending request; allow a retry if the script fails to load.
  function loadCalendly() {
    if (window.Calendly?.initInlineWidget) return Promise.resolve();
    if (loading) return loading;

    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;

      const fail = () => {
        script.remove();
        reject(new Error('widget unavailable'));
      };

      script.onload = () => {
        if (window.Calendly?.initInlineWidget) resolve();
        else fail();
      };
      script.onerror = fail;
      document.head.append(script);
    }).catch(error => {
      loading = null;
      throw error;
    });

    return loading;
  }

  // Preserve native link behavior for modifier clicks and unsupported browsers.
  document.addEventListener('click', async event => {
    const link = event.target.closest('a[data-action="booking"]');
    if (
      !link || event.defaultPrevented || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || event.button !== 0 || !dialog.showModal
    ) return;

    event.preventDefault();
    window.SMNavigation.closeMenu();
    opener = link;
    slotTracked = false;
    locationName = link.dataset.location || 'booking_dialog';

    // Ignore asynchronous responses from dialogs that have already been closed.
    const current = ++sequence;
    holder.replaceChildren();
    status.textContent = 'Loading scheduling options...';
    dialog.showModal();
    window.SMPageEvents.bookingOpen(locationName);

    const timeout = setTimeout(() => {
      if (sequence === current && dialog.open) {
        status.textContent = 'Scheduling is taking longer than expected. Use the link above to open Calendly directly.';
      }
    }, 10000);

    try {
      await loadCalendly();
      if (sequence !== current || !dialog.open) return;

      const url = new URL(link.href);
      const utm = window.SMTracking.bookingAttribution();
      window.Calendly.initInlineWidget({ url: url.href, parentElement: holder, utm });
      status.textContent = 'Select an available time below, or open Calendly directly.';
    } catch (_) {
      if (sequence === current && dialog.open) {
        status.textContent = 'The scheduler could not load. Please use the direct Calendly link above.';
        window.SMPageEvents.bookingError(locationName);
      }
    } finally {
      clearTimeout(timeout);
    }
  });

  document.getElementById('close-booking').addEventListener('click', () => dialog.close());

  // Native dialog handles Escape; restore focus to the visible initiating control.
  dialog.addEventListener('close', () => {
    ++sequence;
    holder.replaceChildren();
    if (opener && opener.offsetParent) opener.focus();
    else if (toggle.offsetParent) toggle.focus();
  });

  // Accept provider messages only from the actual embedded Calendly frame.
  // Generic profile bookings are not classified as a verified deployment review.
  window.addEventListener('message', event => {
    const frame = holder.querySelector('iframe');
    if (
      event.origin !== 'https://calendly.com' || !frame ||
      event.source !== frame.contentWindow || !dialog.open ||
      !event.data || typeof event.data !== 'object'
    ) return;

    if (event.data.event === 'calendly.date_and_time_selected' && !slotTracked) {
      slotTracked = true;
      window.SMPageEvents.bookingSelected(locationName);
    }

    if (event.data.event === 'calendly.event_scheduled') {
      const id = event.data.payload?.invitee?.uri;
      const validInvitee = /^https:\/\/api\.calendly\.com\/scheduled_events\/[^/]+\/invitees\/[^/?#]+$/;
      if (typeof id === 'string' && validInvitee.test(id)) {
        const kind = dedicated ? 'book_deployment_review' : 'booking_completed_unclassified';
        window.SMTracking.confirmed(kind, id, locationName);
      }
    }
  });
})();
