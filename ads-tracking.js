/*
 * Google Ads 轉換追蹤（2026-12 建立）
 * - 點擊 LINE 加好友連結  → 轉換「LINE加好友點擊」
 * - 點擊體驗課 Google 表單 → 轉換「體驗課報名表單點擊」
 * 每頁 <head> 內以 <script src="/ads-tracking.js" defer></script> 載入。
 */
(function () {
  var AW_ID = 'AW-16795254093';
  var LINE_LABEL = 'zo-GCOD848QdEM36zMg-';
  var FORM_LABEL = 'bW0mCOP848QdEM36zMg-';

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
  }
  if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW_ID;
    document.head.appendChild(s);
  }
  window.gtag('config', AW_ID);

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.href || '';
    var label = null;
    var gaEvent = null;
    if (/(^|\/\/)(line\.me|lin\.ee)\//i.test(href)) {
      label = LINE_LABEL;
      gaEvent = 'line_click';
    } else if (/docs\.google\.com\/forms|forms\.gle\//i.test(href)) {
      label = FORM_LABEL;
      gaEvent = 'trial_form_click';
    }
    if (!label) return;
    window.gtag('event', 'conversion', { send_to: AW_ID + '/' + label, transport_type: 'beacon' });
    window.gtag('event', gaEvent, { link_url: href, transport_type: 'beacon' });
  }, true);
})();
