/**
 * patch-final-details.cjs
 * 
 * Correções finais de localização: OG image, chart aria-label, logo SVG personalizado,
 * e quaisquer textos residuais do template Nordlys.
 */

const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');
let content = fs.readFileSync(indexPath, 'utf8');
let changes = 0;

// ===========================================================================
// 1. FIX OG IMAGE — substituir by uma imagem contextual Unsplash
//    (banner social de uma conversa profissional em inglês)
// ===========================================================================
const ogOld = `content="https://cdn.prod.website-files.com/6ac3ae1da2acebbe46438e69/6ac533abd847a17ea0a98839_nordlys-og-v2.jpg" property="og:image"`;
const ogNew = `content="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=630&q=85&fit=crop" property="og:image"`;
if (content.includes(ogOld)) {
  content = content.split(ogOld).join(ogNew);
  console.log(`✅ Fixed OG image`);
  changes++;
}

// ===========================================================================
// 2. FIX CHART SVG ARIA-LABEL
//    Original: "Hourly power price over the last 48 hours, between about 4 and 29 euros per megawatt hour"
//    New: descrição contextual da Experia
// ===========================================================================
const chartAriaOld = `aria-label="Hourly power price over the last 48 hours, between about 4 and 29 euros per megawatt hour"`;
const chartAriaNew = `aria-label="Frequência de prática ativa de inglês nas últimas 48 horas, entre 10 e 20 minutos por sessão"`;
if (content.includes(chartAriaOld)) {
  content = content.split(chartAriaOld).join(chartAriaNew);
  console.log(`✅ Fixed chart aria-label`);
  changes++;
}

// ===========================================================================
// 3. REPLACE NORDLYS "M" LOGO MARK SVG with an "E" for Experia
//    The logo-mark.svg is the Nordlys "M" icon — replace with inline SVG
//    that represents Experia's initial "E" in the same geometric style
// ===========================================================================

// Replace the <img src="/nordlys/...logo-mark.svg"> with an inline SVG
const logoImgOld = `<img src="/nordlys/6ac3c5bcd627bf38d29530d7_nordlys-logo-mark.svg" loading="lazy" alt="Experia logo" class="logo_mark">`;
// Create a geometric "E" SVG that fits the Nordlys aesthetic (monochrome, geometric)
const logoImgNew = `<svg class="logo_mark" height="100%" width="100%" viewBox="0 0 20 20" fill="currentColor" aria-label="Experia logo" role="img">
  <rect x="2" y="2" width="3.2" height="16"/>
  <rect x="2" y="2" width="12" height="3.2"/>
  <rect x="2" y="8.4" width="8" height="3.2"/>
  <rect x="2" y="14.8" width="12" height="3.2"/>
</svg>`;

if (content.includes(logoImgOld)) {
  content = content.split(logoImgOld).join(logoImgNew);
  console.log(`✅ Replaced Nordlys "M" logo with Experia "E" SVG`);
  changes++;
}

// Also fix the second logo occurrence (in the footer/panel)
const logoImgOld2 = `<img src="/nordlys/6ac3c5bcd627bf38d29530d7_nordlys-logo-mark.svg" loading="lazy" alt="Experia logo" class="logo_mark">`;
// Already handled above (global replace), but check the panel mark SVG
// The panel also has a <span class="mark"> with an SVG that uses the "M" shape:
// rect+polygon+rect = the original Nordlys M mark
// Replace with the "E" for Experia in the panel mark too
const panelMarkOld = `<span class="mark"><svg height="100%" width="100%" viewBox="0 0 20 20" style="display: block;"><rect fill="currentColor" height="16" width="3.6" y="2" x="2"></rect><polygon fill="currentColor" points="6.7,2 10,2 13.3,18 10,18"></polygon><rect fill="currentColor" height="16" width="3.6" y="2" x="14.4"></rect></svg></span>`;
const panelMarkNew = `<span class="mark"><svg height="100%" width="100%" viewBox="0 0 20 20" style="display: block;" fill="currentColor" aria-hidden="true"><rect height="16" width="3.2" y="2" x="2"></rect><rect height="3.2" width="12" y="2" x="2"></rect><rect height="3.2" width="8" y="8.4" x="2"></rect><rect height="3.2" width="12" y="14.8" x="2"></rect></svg></span>`;
if (content.includes(panelMarkOld)) {
  content = content.split(panelMarkOld).join(panelMarkNew);
  console.log(`✅ Replaced Nordlys "M" mark in mobile panel with Experia "E"`);
  changes++;
}

// Also fix the loader SVG (the animated logo that shows on page load)
// It also has the M shape: rect + polygon + rect
const loaderSvgOld = `<svg height="100%" width="100%" viewBox="0 0 20 20" style="translate: none; rotate: none; scale: none; opacity: 0; transform: scale(0.6, 0.6);"><rect data-svg-class="m1" height="16" width="3.6" y="2" x="2" class="m1" style="transform-origin: 0px 0px; translate: none; rotate: none; scale: none;" data-svg-origin="3.8000000715255737 18" transform="matrix(1,0,0,1,0,0)"></rect><polygon data-svg-class="m2" points="6.7,2 10,2 13.3,18 10,18" class="m2" style="translate: none; rotate: none; scale: none; transform-origin: 0px 0px; opacity: 1;" data-svg-origin="6.699999809265137 2" transform="matrix(1,0,0,1,0,0)"></polygon><rect data-svg-class="m3" height="16" width="3.6" y="2" x="14.4" class="m3" style="transform-origin: 0px 0px; translate: none; rotate: none; scale: none;" data-svg-origin="16.200000643730164 2" transform="matrix(1,0,0,1,0,0)"></rect></svg>`;
const loaderSvgNew = `<svg height="100%" width="100%" viewBox="0 0 20 20" style="translate: none; rotate: none; scale: none; opacity: 0; transform: scale(0.6, 0.6);" fill="currentColor"><rect data-svg-class="m1" height="16" width="3.2" y="2" x="2" class="m1" style="transform-origin: 2px 2px; translate: none; rotate: none; scale: none;" data-svg-origin="3.6 18" transform="matrix(1,0,0,1,0,0)"></rect><rect data-svg-class="m2" height="3.2" width="12" y="2" x="2" class="m2" style="translate: none; rotate: none; scale: none; transform-origin: 2px 2px; opacity: 1;" data-svg-origin="2 2" transform="matrix(1,0,0,1,0,0)"></rect><rect data-svg-class="m3" height="3.2" width="8" y="8.4" x="2" class="m3" style="transform-origin: 2px 8.4px; translate: none; rotate: none; scale: none;" data-svg-origin="2 8.4" transform="matrix(1,0,0,1,0,0)"></rect><rect data-svg-class="m4" height="3.2" width="12" y="14.8" x="2" class="m4" style="transform-origin: 2px 14.8px; translate: none; rotate: none; scale: none;" data-svg-origin="2 14.8" transform="matrix(1,0,0,1,0,0)"></rect></svg>`;
if (content.includes(loaderSvgOld)) {
  content = content.split(loaderSvgOld).join(loaderSvgNew);
  console.log(`✅ Replaced Nordlys "M" loader animation with Experia "E"`);
  changes++;
}

// ===========================================================================
// 4. FIX PAGE LANG — still "en", should be "pt-BR" for a Brazilian landing page
// ===========================================================================
const langOld = `lang="en" nighteye="disabled"`;
const langNew = `lang="pt-BR" nighteye="disabled"`;
if (content.includes(langOld)) {
  content = content.split(langOld).join(langNew);
  console.log(`✅ Fixed lang="en" → lang="pt-BR"`);
  changes++;
}

// ===========================================================================
// 5. FIX FAVICON — still using Nordlys CDN icon
//    Replace with a data: URI of a simple "E" favicon (base64 SVG)
// ===========================================================================
// Replace all nordlys icon CDN links with a simple data URI
const faviconCDN = /href="https:\/\/cdn\.prod\.website-files\.com\/6ac3ae1da2acebbe46438e69\/6ac4d87[^"]+"/g;
const faviconNew = `href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'><rect fill='%23C9BDFF' x='2' y='2' width='3.2' height='16'/><rect fill='%23C9BDFF' x='2' y='2' width='12' height='3.2'/><rect fill='%23C9BDFF' x='2' y='8.4' width='8' height='3.2'/><rect fill='%23C9BDFF' x='2' y='14.8' width='12' height='3.2'/></svg>"`;
const faviconMatches = content.match(faviconCDN) || [];
if (faviconMatches.length > 0) {
  content = content.replace(faviconCDN, faviconNew);
  console.log(`✅ Replaced ${faviconMatches.length} Nordlys CDN favicon links with Experia "E" SVG`);
  changes += faviconMatches.length;
}

// ===========================================================================
// 6. FIX "Narvik" remaining in visible text (captions, etc.)
// ===========================================================================
const narvikFixes = [
  [`São Paulo, Brasil · Metodologia Experia`, `São Paulo, Brasil · Metodologia Experia`], // already OK
];
// Check if any "Narvik" or "Norway" appears in visible text
const narvikVisible = content.match(/Narvik|Norway|narvik/g);
if (narvikVisible) {
  console.log(`⚠️ Still found visible Narvik/Norway: ${narvikVisible.length}x`);
  content = content.replace(/Narvik, Norway/gi, 'São Paulo, Brasil');
  content = content.replace(/Narvik Campus/gi, 'Plataforma Experia');
  content = content.replace(/Narvik/gi, 'Experia');
  changes += narvikVisible.length;
  console.log(`✅ Fixed all Narvik references`);
}

// ===========================================================================
// 7. FIX META GENERATOR — remove "Webflow" generator tag
// ===========================================================================
const webflowGen = `<meta content="Webflow" name="generator">`;
const webflowGenNew = `<meta content="Experia · Astro + Nordlys" name="generator">`;
if (content.includes(webflowGen)) {
  content = content.split(webflowGen).join(webflowGenNew);
  console.log(`✅ Fixed meta generator (Webflow → Experia/Astro)`);
  changes++;
}

// ===========================================================================
// 8. FIX "data-wf-domain" / "data-wf-page" / "data-wf-site"
//    Still references internal Webflow IDs — make them Experia
// ===========================================================================
content = content.replace(/data-wf-domain="[^"]*"/g, 'data-wf-domain="experia.com.br"');
content = content.replace(/data-wf-page="[^"]*"/g, 'data-wf-page="experia-turma-alpha"');
content = content.replace(/data-wf-site="[^"]*"/g, 'data-wf-site="experia-2026"');
console.log(`✅ Fixed data-wf-* attributes`);
changes++;

// ===========================================================================
// 9. FIX "preconnect" to Webflow CDN — not needed for our deployment
//    Remove the preconnect to website-files.com (we serve from /nordlys/ locally)
// ===========================================================================
const preconnectOld = `<link href="https://cdn.prod.website-files.com/" rel="preconnect" crossorigin="anonymous">`;
// Remove it (not critical but clean)
if (content.includes(preconnectOld)) {
  content = content.split(preconnectOld).join('<!-- preconnect removed: assets served locally -->');
  console.log(`✅ Removed unnecessary Webflow CDN preconnect`);
  changes++;
}

// ===========================================================================
// 10. SAVE
// ===========================================================================
fs.writeFileSync(indexPath, content, 'utf8');
console.log(`\n✅ PATCH FINAL DONE — ${changes} total changes applied`);
