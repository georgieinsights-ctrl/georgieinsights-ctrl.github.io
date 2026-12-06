/*
  Google Analytics 4 with a cookie-consent banner (GDPR-friendly).
  Nothing loads and no cookies are set until a visitor clicks "Accept".
  To switch analytics on, paste your GA4 Measurement ID below (looks like G-XXXXXXXXXX).
*/
(function () {
  var GA_ID = ''; // <- your GA4 Measurement ID goes here
  var KEY = 'gg-consent';

  if (!GA_ID) return; // analytics not set up yet: no banner, no tracking

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (window.gtag) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  // Track the clicks that matter: email, LinkedIn, CV and case studies.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a || !window.gtag) return;
    var href = a.getAttribute('href') || '';
    var name = null;
    if (href.indexOf('mailto:') === 0) name = 'click_email';
    else if (href.indexOf('linkedin.com') > -1) name = 'click_linkedin';
    else if (href.indexOf('work/') > -1) name = 'open_case_study';
    if (name) window.gtag('event', name, { link_url: href, link_text: (a.textContent || '').trim().slice(0, 80) });
  });

  var root = document.currentScript && document.currentScript.getAttribute('data-root') || '';

  function banner() {
    var st = document.createElement('style');
    st.textContent = '#cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:560px;margin-left:auto;box-sizing:border-box;background:#fff;color:#111;border:1px solid #E6E6E3;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.12);padding:18px 20px;display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;font:14px/1.5 Inter,system-ui,sans-serif}#cc p{flex:1 1 260px;margin:0}#cc a{color:#111}#cc button{font:inherit;font-weight:500;border-radius:999px;padding:9px 16px;cursor:pointer;border:1px solid #E2E2E2;background:#fff;color:#111}#cc button.yes{background:#111;border-color:#111;color:#fff}';
    document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'cc';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookie consent');
    d.innerHTML = '<p>I use Google Analytics to see how visitors find this site. Is that OK? ' +
      '<a href="' + root + 'privacy.html">Privacy</a></p>' +
      '<button type="button" class="no">Decline</button>' +
      '<button type="button" class="yes">Accept</button>';
    document.body.appendChild(d);
    d.querySelector('.yes').onclick = function () { setChoice('yes'); d.remove(); loadGA(); };
    d.querySelector('.no').onclick = function () { setChoice('no'); d.remove(); };
  }

  var c = getChoice();
  if (c === 'yes') loadGA();
  else if (c !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
    else banner();
  }
})();
