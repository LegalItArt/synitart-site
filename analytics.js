/* synitart.com 방문 통계 (GA4 G-Q7QY2Q8K5J). 처리 내용은 /privacy.html 제2·3·7항과 맞춰 관리한다.
   광고용 신호는 끄고, 실제 도메인에서만 보낸다. 이름·연락처 등 입력값은 보내지 않는다.
   /syn/ 페이지가 바로 window.gtag를 부르므로 <head>에서 defer 없이 읽는다. */
(function () {
  var ID = 'G-Q7QY2Q8K5J';
  if (!/^(www\.)?synitart\.com$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  /* 코칭 무료 신청 버튼(구글 폼) 클릭 */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="docs.google.com/forms"]');
    if (a) window.gtag('event', 'form_link_click', { page: location.pathname });
  });
})();
