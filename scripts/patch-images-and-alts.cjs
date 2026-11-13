/**
 * patch-images-and-alts.cjs
 * 
 * Substitui imagens genéricas do template Nordlys por imagens contextualizadas
 * para a Experia/LexiQuest, e corrige todos os alt texts residuais.
 * 
 * Estratégia de imagens:
 * - Usamos imagens Unsplash Source (via URL direta, sem API key)
 *   que mostram contextos reais de aprendizado/conversação em inglês
 * - As 4 fotos do template mapeiam para:
 *   1. narvik-campus → pessoa em sessão de conversa com laptop (Portal/Chat IA)
 *   2. tensorfield-training-hall → conversa profissional / reunião em inglês
 *   3. helix-fiber-network → mentoria ao vivo / video call
 *   4. orbit-satellite-vision → profissional estudando / fluência no trabalho
 */

const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');
let content = fs.readFileSync(indexPath, 'utf8');
let changes = 0;

// ===========================================================================
// 1. FIX LOGO ALT TEXTS
// ===========================================================================
const logoAltFixes = [
  ['alt="Nordlys logo" class="logo_mark"', 'alt="Experia logo" class="logo_mark"'],
  ['alt="Nordlys logo"', 'alt="Experia logo"'],
];
for (const [from, to] of logoAltFixes) {
  const count = (content.split(from).length - 1);
  if (count > 0) {
    content = content.split(from).join(to);
    console.log(`✅ Fixed logo alt (${count}x): "${from.substring(0,40)}" → "${to.substring(0,40)}"`);
    changes += count;
  }
}

// ===========================================================================
// 2. FIX WAVEFORM SECTION ALT
// ===========================================================================
const wmAlt = 'alt="Abstract violet aurora light background for the wordmark on the Nordlys Overview page"';
const wmAltNew = 'alt="Shader de fundo auroral — seção de CTA Experia"';
if (content.includes(wmAlt)) {
  content = content.split(wmAlt).join(wmAltNew);
  console.log(`✅ Fixed waveform alt`);
  changes++;
}

// ===========================================================================
// 3. FIX "Silicon wafer with chip dies" alt
// ===========================================================================
if (content.includes('Silicon wafer with chip dies')) {
  content = content.split('Silicon wafer with chip dies').join('Estrutura de prática dos 4 Portais Experia');
  console.log(`✅ Fixed "Silicon wafer" alt`);
  changes++;
}

// ===========================================================================
// 4. REPLACE PLATE IMAGE (narvik-campus → conversa com IA / laptop)
//    Unsplash: pessoa em conversa via laptop, ambiente moderno
// ===========================================================================

// The plate section has the narvik-campus image with a full srcset from Webflow CDN
// We replace the entire <img> in the frame div with a clean Unsplash image

const plateImgOld = `src="/nordlys/6ac52d0c7ba9191d0929003b_nordlys-home-01-01-hero-narvik-campus.webp" loading="lazy" sizes="(max-width: 767px) 100vw, 768px" srcset="https://cdn.prod.website-files.com/6ac3ae1da2acebbe46438e69/6ac52d0c7ba9191d0929003b_nordlys-home-01-01-hero-narvik-campus-p-500.webp 500w, https://cdn.prod.website-files.com/6ac3ae1da2acebbe46438e69/6ac52d0c7ba9191d0929003b_nordlys-home-01-01-hero-narvik-campus-p-800.webp 800w, https://cdn.prod.website-files.com/6ac3ae1da2acebbe46438e69/6ac52d0c7ba9191d0929003b_nordlys-home-01-01-hero-narvik-campus-p-1080.webp 1080w, https://cdn.prod.website-files.com/6ac3ae1da2acebbe46438e69/6ac52d0c7ba9191d0929003b_nordlys-home-01-01-hero-narvik-campus.webp 1280w" alt="Plataforma de aprendizado Experia"`;

const plateImgNew = `src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1280&q=85&fit=crop" loading="lazy" sizes="(max-width: 767px) 100vw, 768px" alt="Profissional em sessão de prática de inglês com IA — Método Experia"`;

if (content.includes(plateImgOld)) {
  content = content.split(plateImgOld).join(plateImgNew);
  console.log(`✅ Replaced plate/narvik-campus image → Unsplash conversa IA`);
  changes++;
} else {
  console.log(`⚠️ Plate image not found (may have been partially changed)`);
  // Try partial match on the src only
  const partialOld = `src="/nordlys/6ac52d0c7ba9191d0929003b_nordlys-home-01-01-hero-narvik-campus.webp"`;
  const partialNew = `src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1280&q=85&fit=crop"`;
  if (content.includes(partialOld)) {
    content = content.split(partialOld).join(partialNew);
    console.log(`  ✅ Partial plate src replaced`);
    changes++;
  }
}

// ===========================================================================
// 5. REPLACE TENSORFIELD TRAINING HALL → Conversa profissional / reunião
//    Used in: Portal 01 (Jordan), Case 01 (Eng Software), Portal section
//    Unsplash: profissionais em reunião / video call em inglês
// ===========================================================================

// Replace the src in all occurrences (strip CDN srcsets too)
const tensorSrcOld = `/nordlys/6ac52d0c741e8ebcac4b4b14_nordlys-home-01-02-case-tensorfield-training-hall.webp`;
const tensorSrcNew = `https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=85&fit=crop`;

// Count occurrences
const tensorCount = (content.split(tensorSrcOld).length - 1);
if (tensorCount > 0) {
  content = content.split(tensorSrcOld).join(tensorSrcNew);
  console.log(`✅ Replaced tensorfield image (${tensorCount}x) → Unsplash reunião profissional`);
  changes += tensorCount;
}

// Also strip the srcset that references Webflow CDN for tensorfield
const tensorSrcsetPattern = /srcset="[^"]*tensorfield[^"]*"\s*/g;
const tensorSrcsetCount = (content.match(tensorSrcsetPattern) || []).length;
if (tensorSrcsetCount > 0) {
  content = content.replace(tensorSrcsetPattern, '');
  console.log(`✅ Removed ${tensorSrcsetCount} tensorfield srcsets`);
  changes += tensorSrcsetCount;
}

// ===========================================================================
// 6. REPLACE HELIX FIBER NETWORK → Mentoria ao vivo / video call
//    Used in: Portal 02 (Miles), Case section
//    Unsplash: pessoa em video call / mentoria online
// ===========================================================================

const helixSrcOld = `/nordlys/6ac52c78017cbb0b57aa6a52_nordlys-home-01-03-case-helix-fiber-network.webp`;
const helixSrcNew = `https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=1200&q=85&fit=crop`;

const helixCount = (content.split(helixSrcOld).length - 1);
if (helixCount > 0) {
  content = content.split(helixSrcOld).join(helixSrcNew);
  console.log(`✅ Replaced helix/fiber image (${helixCount}x) → Unsplash mentoria video`);
  changes += helixCount;
}

const helixSrcsetPattern = /srcset="[^"]*helix[^"]*"\s*/g;
const helixSrcsetCount = (content.match(helixSrcsetPattern) || []).length;
if (helixSrcsetCount > 0) {
  content = content.replace(helixSrcsetPattern, '');
  console.log(`✅ Removed ${helixSrcsetCount} helix srcsets`);
  changes += helixSrcsetCount;
}

// ===========================================================================
// 7. REPLACE ORBIT SATELLITE VISION → Fluência profissional / trabalho global
//    Used in: Portal 03 (Zack), Case section
//    Unsplash: profissional em call internacional / confiante
// ===========================================================================

const orbitSrcOld = `/nordlys/6ac52d0c8295be0f073adab1_nordlys-home-01-04-case-orbit-satellite-vision.webp`;
const orbitSrcNew = `https://images.unsplash.com/photo-1573164574511-73c773193279?w=1200&q=85&fit=crop`;

const orbitCount = (content.split(orbitSrcOld).length - 1);
if (orbitCount > 0) {
  content = content.split(orbitSrcOld).join(orbitSrcNew);
  console.log(`✅ Replaced orbit/satellite image (${orbitCount}x) → Unsplash profissional global`);
  changes += orbitCount;
}

const orbitSrcsetPattern = /srcset="[^"]*orbit[^"]*"\s*/g;
const orbitSrcsetCount = (content.match(orbitSrcsetPattern) || []).length;
if (orbitSrcsetCount > 0) {
  content = content.replace(orbitSrcsetPattern, '');
  console.log(`✅ Removed ${orbitSrcsetCount} orbit srcsets`);
  changes += orbitSrcsetCount;
}

// ===========================================================================
// 8. CLEAN REMAINING NORDLYS SRCSETS (Webflow CDN references to other images)
//    These are in-line srcsets that point to Webflow's CDN for narvik-campus
// ===========================================================================

const narvikSrcsetPattern = /srcset="[^"]*narvik[^"]*"\s*/g;
const narvikSrcsetCount = (content.match(narvikSrcsetPattern) || []).length;
if (narvikSrcsetCount > 0) {
  content = content.replace(narvikSrcsetPattern, '');
  console.log(`✅ Removed ${narvikSrcsetCount} narvik srcsets`);
  changes += narvikSrcsetCount;
}

// ===========================================================================
// 9. FIX "Ambiente de mentoria ao vivo" duplicate alts that point to wrong images
//    Case: orbit image now shows "Estrutura de prática dos 4 Portais"
// ===========================================================================

// The alts for the reel/case section - fix the ones that reference satellite/orbit context
// (these are now the mentoria video image, so the alt was already OK in some cases)
// Just make sure the data-wf-domain reflects Experia
content = content.split('data-wf-domain="nordlysa-template.webflow.io"').join('data-wf-domain="experia.com.br"');
content = content.split('data-wf-domain="nordlys.webflow.io"').join('data-wf-domain="experia.com.br"');

// ===========================================================================
// 10. FIX CAPTION TEXTS THAT MENTION NORDLYS / GENERIC TEMPLATE STUFF
// ===========================================================================

const captionFixes = [
  // Plate caption
  ['São Paulo, Brasil · Metodologia Experia', 'São Paulo, Brasil · Metodologia Experia'], // already OK
  // If there's still a "Narvik" reference in visible text
  ['Narvik Campus', 'Plataforma Experia'],
  ['Narvik, Norway', 'São Paulo, Brasil'],
  ['nordlys-icon', 'experia-icon'],
];

for (const [from, to] of captionFixes) {
  if (from !== to && content.includes(from)) {
    const count = (content.split(from).length - 1);
    content = content.split(from).join(to);
    console.log(`✅ Fixed caption (${count}x): "${from}" → "${to}"`);
    changes += count;
  }
}

// ===========================================================================
// 11. FIX PRODUCTS SECTION IMAGES (4 Portais)
//     Portal 04 (Alexandra) uses tensorfield again — should use a different image
// ===========================================================================

// The Portal 04 Alexandra currently uses tensorfield (which we already replaced to meeting image)
// Let's make sure it uses a 4th unique image — we need to find the Portal 04 specifically
// Portal 04 Alexandra alt text
const alexandra4Old = `alt="Portal 04 Alexandra" class="prd-img_img"`;
// Find the img tag for Alexandra and give it a unique image
// We need to change the src that immediately precedes this alt
// Since we can't easily do regex lookbehind on the full img tag, let's find the whole block
const alexandraImgPattern = /src="[^"]*" loading="lazy" [^>]*alt="Portal 04 Alexandra"/g;
const alexandraMatches = content.match(alexandraImgPattern);
if (alexandraMatches) {
  for (const match of alexandraMatches) {
    const replacement = match.replace(/src="[^"]*"/, `src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1200&q=85&fit=crop"`);
    content = content.split(match).join(replacement);
    console.log(`✅ Fixed Portal 04 Alexandra image → unique Unsplash`);
    changes++;
  }
}

// ===========================================================================
// SAVE
// ===========================================================================
fs.writeFileSync(indexPath, content, 'utf8');
console.log(`\n✅ DONE — ${changes} total changes applied to index.astro`);
