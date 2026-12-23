(function() {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e2 of document.querySelectorAll(`link[rel="modulepreload"]`)) t(e2);
  new MutationObserver((e2) => {
    for (let n of e2) if (n.type === `childList`) for (let e3 of n.addedNodes) e3.tagName === `LINK` && e3.rel === `modulepreload` && t(e3);
  }).observe(document, { childList: true, subtree: true });
  function t(e2) {
    var t2;
    if (e2.ep) return;
    e2.ep = true;
    let n = (t2 = {}, e2.integrity && (t2.integrity = e2.integrity), e2.referrerPolicy && (t2.referrerPolicy = e2.referrerPolicy), t2.credentials = e2.crossOrigin === `use-credentials` ? `include` : e2.crossOrigin === `anonymous` ? `omit` : `same-origin`, t2);
    fetch(e2.href, n);
  }
})();
