"""Automated Playwright verification suite for Mirolex Solutions static pages."""
import pathlib
import sys
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ['index.html', 'services.html', 'markets.html', 'our-work.html', 'contact.html']
WIDTHS = [1440, 1024, 768, 390, 320]
FORBIDDEN_TERMS = ['egypt', 'household cleaning', 'heg.webp', 'client review: to be added']


def run(base_url: str) -> None:
    failures = []

    # 1. Static content hygiene checks
    for page in PAGES:
        txt = (ROOT / page).read_text(encoding='utf-8').lower()
        for term in FORBIDDEN_TERMS:
            if term in txt:
                failures.append(f'Forbidden term "{term}" found in {page}')
        for required in ['og:title', 'og:description', 'og:image', 'images/favicon.png']:
            if required not in txt:
                failures.append(f'Missing "{required}" in {page}')

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page_errors = []
        local_404s = []

        # 2. Layout, assets & responsive widths audit
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
        page = ctx.new_page()
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('response', lambda r: local_404s.append(f'{r.status} {r.url}')
                if base_url in r.url and r.status >= 400 else None)

        for name in PAGES:
            url = f'{base_url}/{name}'
            for w in WIDTHS:
                page.set_viewport_size({'width': w, 'height': 900 if w > 800 else 844})
                page.goto(url, wait_until='domcontentloaded')
                page.wait_for_timeout(150)
                if not page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'):
                    failures.append(f'Horizontal overflow on {name} at {w}px')

        # 3. Interactive widgets & navigation
        page.set_viewport_size({'width': 1440, 'height': 900})
        page.goto(f'{base_url}/index.html', wait_until='domcontentloaded')
        page.click('#tg')
        if page.evaluate('document.documentElement.dataset.theme') != 'dark':
            failures.append('Theme toggle failed to switch to dark')
        page.click('#tg')

        page.click('#chb')
        if page.evaluate('document.getElementById("chp").hidden'):
            failures.append('Chat panel failed to open')
        page.fill('#chi', 'What about Malaysia?')
        page.click('#chf button[type="submit"]')
        page.wait_for_timeout(450)
        chat_reply = page.inner_text('#chl')
        if 'malaysia' not in chat_reply.lower():
            failures.append('Chat assistant did not respond about Malaysia')
        page.click('#chp .ch-close')
        if not page.evaluate('document.getElementById("chp").hidden'):
            failures.append('Chat panel close button failed')

        page.goto(f'{base_url}/services.html', wait_until='domcontentloaded')
        page.click('.pillar-tab[data-pillar="1"]')
        if page.inner_text('#pillar-title') != 'International Matchmaking':
            failures.append('Services pillar tab did not switch spotlight card')
        if 'interest=' not in (page.get_attribute('#pillar-cta', 'href') or ''):
            failures.append('Services pillar CTA did not update contextual interest query')

        page.goto(f'{base_url}/markets.html', wait_until='domcontentloaded')
        page.click('.corridor-btn[data-corridor="malaysia"]')
        if page.get_attribute('#markets-map', 'data-active') != 'malaysia':
            failures.append('Markets corridor button did not activate Malaysia map filter')

        # 4. Contextual WhatsApp, mailto & enquiry query links
        for name in PAGES:
            page.goto(f'{base_url}/{name}', wait_until='domcontentloaded')
            wa_hrefs = page.evaluate(
                'Array.from(document.querySelectorAll("a[href*=\\"wa.me\\"]:not(.nav-drawer-cta)")).map(a => a.href)'
            )
            wa_texts = []
            for href in wa_hrefs:
                qs = parse_qs(urlparse(href).query)
                txt = (qs.get('text') or [''])[0].strip()
                if not txt:
                    failures.append(f'Missing WhatsApp ?text= on {name}: {href}')
                wa_texts.append(txt)
            if len(wa_texts) != len(set(wa_texts)):
                failures.append(f'Duplicate WhatsApp preset text found on {name}')

            mail_hrefs = page.evaluate(
                'Array.from(document.querySelectorAll("a[href^=\\"mailto:\\"]")).map(a => a.href)'
            )
            for href in mail_hrefs:
                qs = parse_qs(urlparse(href).query)
                if not (qs.get('subject') or [''])[0].strip() or not (qs.get('body') or [''])[0].strip():
                    failures.append(f'Missing mailto subject/body preset on {name}: {href}')

        page.goto(f'{base_url}/contact.html?interest=Seek+regulatory+or+documentation+guidance', wait_until='domcontentloaded')
        if page.eval_on_selector('#cf select[name="t"]', 'el => el.value') != 'Seek regulatory or documentation guidance':
            failures.append('contact.html did not pre-select interest option from query string')

        # Mobile hamburger drawer + swipe dots
        page.set_viewport_size({'width': 390, 'height': 844})
        page.goto(f'{base_url}/markets.html', wait_until='domcontentloaded')
        page.click('#nav-toggle')
        page.wait_for_timeout(150)
        if not page.is_visible('#nav-drawer'):
            failures.append('Mobile navigation drawer failed to open')
        page.click('#nav-close')

        if page.locator('#mg-dots .swipe-dot').count() != 6:
            failures.append('Expected 6 mobile market swipe dots on markets.html')

        browser.close()

    if page_errors or local_404s or failures:
        print('PAGE_ERRORS:', page_errors)
        print('LOCAL_404S:', local_404s)
        print('FAILURES:', failures)
        sys.exit(1)

    print('ALL SMOKE CHECKS PASSED!')


if __name__ == '__main__':
    base = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3000'
    run(base)
