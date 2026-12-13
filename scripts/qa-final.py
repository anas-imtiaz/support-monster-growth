"""Offline browser and static SEO checks. Third-party requests mocked/blocked.
Install playwright and beautifulsoup4; set CHROMIUM_PATH if required.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
import json, os, mimetypes, xml.etree.ElementTree as ET
p=Path(__file__).resolve().parents[1]; dist=p; route='/'
html=(dist/'index.html').read_text(); soup=BeautifulSoup(html,'html.parser')
assert '__PAGE_URL__' not in html and '__BOOKING_URL__' not in html
canonical=soup.select_one('link[rel=canonical]')['href']; assert canonical.endswith(route)
assert soup.select_one('meta[property="og:url"]')['content']==canonical
assert len(soup.select('h1'))==1 and all(soup.select_one(x) for x in ['header','main','article','section','footer','title','meta[name=description]'])
assert len({x['id'] for x in soup.select('[id]')})==len(soup.select('[id]'))
for el in soup.select('a[href^="#"]'):
 assert soup.find(id=el['href'][1:]),el['href']
for el in soup.select('img[src],script[src],link[href]'):
 url=el.get('src',el.get('href')); 
 if url.startswith('assets/'):assert (dist/url).is_file(),url
for img in soup.select('img'):assert img.has_attr('alt') and img.has_attr('width') and img.has_attr('height')
graph=json.loads(soup.select_one('script[type="application/ld+json"]').string)['@graph']; types={x['@type'] for x in graph};assert types=={'Organization','Service','BreadcrumbList','FAQPage'}
faq=next(x for x in graph if x['@type']=='FAQPage')['mainEntity']; visible=[(x.summary.get_text(strip=True),x.p.get_text(strip=True)) for x in soup.select('.mg-faq-list details')];assert [(x['name'],x['acceptedAnswer']['text']) for x in faq]==visible
assert ET.parse(dist/'sitemap.xml').find('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc').text==canonical
robots=soup.select_one('meta[name=robots]')['content'];assert ('Sitemap:' in (dist/'robots.txt').read_text())==('noindex' not in robots)
# Offline DOM harness: substitute local assets without mutating the parsed tree.
# BeautifulSoup's link replacement can corrupt sibling traversal on formatted HTML.
import base64, re
script_sources = []

def inline_asset(match):
 tag = BeautifulSoup(match.group(), 'html.parser').find(True)
 if tag.name == 'link':
  if 'stylesheet' in tag.get('rel', []) and tag['href'].startswith('assets/'):
   return '<style>' + (dist/tag['href'].lstrip('/')).read_text() + '</style>'
  return ''  # No external fonts, preconnects or favicon in offline harness.
 if tag.name == 'script':
  script_sources.append((dist/tag['src'].lstrip('/')).read_text())
  return ''  # Run explicitly after fixture setup, in document order.
 if tag.name == 'img':
  file = dist/tag['src'].lstrip('/')
  tag['src'] = 'data:' + mimetypes.guess_type(file)[0] + ';base64,' + base64.b64encode(file.read_bytes()).decode()
  return str(tag)
 return match.group()

html = re.sub(r'<link\b[^>]*>|<script\b[^>]*\bsrc=[^>]*>\s*</script>|<img\b[^>]*>', inline_asset, html, flags=re.I)
assert len(script_sources) == len(soup.select('script[src]'))
verified = soup.html['data-booking-verified'] == 'true'
results = []
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 for width,height in [(320,800),(390,844),(768,1024),(1440,1000)]:
  page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('https://**/*',lambda r:r.abort())
  page.evaluate('window.__cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:"layout-shift",buffered:true});')
  page.set_content(html,wait_until='load')
  # Test fixture only: supplies mock attribution input and mock official widget, never ships to site.
  page.evaluate("""()=>{const Native=URLSearchParams;window.URLSearchParams=class extends Native{constructor(value){super(value===''?'utm_source=google&utm_medium=organic&utm_campaign=interview_test&utm_content=private@example.com':value)}};window.Calendly={initInlineWidget({parentElement,utm}){window.__mockUtm=utm;parentElement.append(document.createElement('iframe'));}};}""")
  for code in script_sources:page.evaluate(code)
  page.wait_for_timeout(200)
  initial=page.evaluate('''()=>({width:document.documentElement.scrollWidth,inner:innerWidth,cls:window.__cls,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length})''');assert initial['width']==width and initial['broken']==0 and initial['cls']==0,initial
  if width in [390,1440] and not verified:page.screenshot(path=str(p/'reports'/f'preview-{width}.png'),full_page=True,animations='disabled')
  if width<1101:
   page.locator('#nav-hamburger').click();assert page.locator('#mobile-menu').is_visible();page.keyboard.press('Escape');assert not page.locator('#mobile-menu').is_visible()
  page.locator('.mg-faq-list summary').first.click();assert page.locator('.mg-faq-list details').first.get_attribute('open') is not None
  page.locator('[data-action="booking"][data-location="hero"]').click();assert page.locator('#booking-dialog').is_visible();page.wait_for_function('!!window.__mockUtm');assert page.evaluate('window.__mockUtm')=={'utmSource':'google','utmMedium':'organic','utmCampaign':'interview_test'}
  assert not any(x['event'] in ['book_deployment_review','request_phone_callback','booking_completed_unclassified'] for x in page.evaluate('dataLayer'))
  # Synthetic message objects exercise handler contract, not actual provider behavior.
  page.evaluate("""()=>{const f=document.querySelector('#booking-frame iframe').contentWindow;const payload={invitee:{uri:'https://api.calendly.com/scheduled_events/qa-event/invitees/qa-invitee'}};const send=(origin,source,event,p={})=>dispatchEvent(new MessageEvent('message',{origin,source,data:{event,payload:p}}));send('https://wrong.test',f,'calendly.event_scheduled',payload);send('https://calendly.com',window,'calendly.event_scheduled',payload);}""")
  assert not any(x['event'] in ['book_deployment_review','booking_completed_unclassified'] for x in page.evaluate('dataLayer'))
  page.evaluate("""()=>{const f=document.querySelector('#booking-frame iframe').contentWindow;const payload={invitee:{uri:'https://api.calendly.com/scheduled_events/qa-event/invitees/qa-invitee'}};const send=(event,p={})=>dispatchEvent(new MessageEvent('message',{origin:'https://calendly.com',source:f,data:{event,payload:p}}));send('calendly.date_and_time_selected');send('calendly.date_and_time_selected');send('calendly.event_scheduled',payload);send('calendly.event_scheduled',payload);}""")
  events=page.evaluate('dataLayer');names=[x['event'] for x in events];expected='book_deployment_review' if verified else 'booking_completed_unclassified'
  assert names.count(expected)==1 and names.count('booking_slot_selected')==1,names
  assert ('book_deployment_review' in names)==verified
  page.keyboard.press('Escape');assert not page.locator('#booking-dialog').is_visible()
  page.wait_for_timeout(100);assert page.locator('[data-action="booking"][data-location="hero"]').evaluate('el=>document.activeElement===el')
  page.evaluate('document.addEventListener("click",e=>{if(e.target.closest("a[data-action]"))e.preventDefault()})')
  for action in ['demo','callback','social']:page.locator(f'[data-action="{action}"]').first.click()
  events=page.evaluate('dataLayer');names=[x['event'] for x in events];assert {'cta_click','booking_widget_open','faq_expand','start_live_ai_demo','callback_handoff','whatsapp_or_social_chat_click'}.issubset(names)
  assert 'request_phone_callback' not in names
  assert 'private@example.com' not in json.dumps(events) and 'qa-invitee' not in json.dumps(events)
  assert next(x for x in events if x['event']=='faq_expand')['cta_name'] is None
  assert page.evaluate("[SMTracking.confirmed('request_phone_callback','qa-only-id'),SMTracking.confirmed('request_phone_callback','qa-only-id')]")==[True,False]
  assert not errors,errors
  results.append({'viewport':f'{width}x{height}','initial':initial,'booking_classification':expected,'synthetic_message_deduplication':'pass','wrong_origin_source_rejection':'pass','campaign_allowlist_and_pii_exclusion':'pass','keyboard_menu_dialog':'pass','local_intent_events':'pass','callback_adapter_deduplication':'pass','uncaught_js_errors':errors,'status':'pass'});page.close()
 b.close()
report={'scope':'Offline Chromium DOM QA with inlined local assets, fallback fonts and synthetic provider messages; no actual bookings/calls, no production verification or Lighthouse.','seo_static_checks':['single H1','semantic landmarks','unique IDs','local links and assets','image alt and dimensions','four JSON-LD types parse','visible FAQ matches schema','canonical/OG/sitemap consistency','robots mode consistency'],'results':results}
(p/'reports'/('qa-verified-fixture.json' if verified else 'qa-final.json')).write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
