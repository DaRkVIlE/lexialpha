/* BOTTOM BLUR (Strand-style): Chrome and Edge get the five SVG filters (#kb-0 to #kb-4: soft blur plus a slight RGB split) on .bottom-blur_layer. Other browsers keep the plain blur set on the classes. GSAP comes from Webflow (Site settings > GSAP).
   Also keeps rich-text figure captions at a readable 12px (runs after the site motion script). */
(function () {
  var apply = function () {
    if (!window.gsap) return;
    gsap.to(gsap.utils.toArray('.w-richtext figcaption'), { fontSize: 12, duration: 0 });
    if (!window.chrome || !(window.CSS && CSS.supports('backdrop-filter', 'url(#kb-0)')) || !gsap.utils.toArray('#kb-0').length) return;
    gsap.utils.toArray('.bottom-blur_layer').forEach(function (layer, i) {
      gsap.set(layer, { backdropFilter: 'url(#kb-' + i + ')' });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();