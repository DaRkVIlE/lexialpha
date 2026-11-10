/**
 * LexiQuest Fase 1 — Patch de meta tags e seção ciência colapsível
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');
let src = readFileSync(filePath, 'utf8');
const changes = [];

function replace(desc, from, to) {
  if (!src.includes(from)) {
    changes.push({ ok: false, desc, snippet: from.slice(0, 80) });
    return;
  }
  const n = (src.split(from).length - 1);
  src = src.replaceAll(from, to);
  changes.push({ ok: true, desc, n });
}

function replaceRegex(desc, pattern, to) {
  const before = src;
  src = src.replace(pattern, to);
  if (src !== before) {
    changes.push({ ok: true, desc, n: 1 });
  } else {
    changes.push({ ok: false, desc, snippet: pattern.toString().slice(0, 80) });
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 1. META TAGS — title, description, twitter:card (§11.6)
// ═══════════════════════════════════════════════════════════════════════════
replaceRegex(
  'Meta: atualizar <title>',
  /<title>[^<]*<\/title>/,
  '<title>LexiQuest Turma Alpha · Fale inglês com prática diária</title>'
);

replaceRegex(
  'Meta: atualizar description',
  /<meta name="description" content="[^"]*"\s*\/?>/,
  '<meta name="description" content="15 vagas, início em 1º/12. 15 min por dia de conversa por voz com IA e 3 encontros semanais ao vivo. Garantia de 30 dias." />'
);

// twitter:card — adicionar após og:image ou description se não existir
if (!src.includes('twitter:card')) {
  replace(
    'Meta: adicionar twitter:card após description',
    '<meta name="description" content="15 vagas, início em 1º/12. 15 min por dia de conversa por voz com IA e 3 encontros semanais ao vivo. Garantia de 30 dias." />',
    `<meta name="description" content="15 vagas, início em 1º/12. 15 min por dia de conversa por voz com IA e 3 encontros semanais ao vivo. Garantia de 30 dias." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="LexiQuest Turma Alpha · Fale inglês com prática diária" />
  <meta name="twitter:description" content="15 vagas, início em 1º/12. 15 min por dia de conversa por voz com IA e 3 encontros semanais ao vivo. Garantia de 30 dias." />`
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 2. SEÇÃO CIÊNCIA — tornar colapsível com <details>/<summary> + tabela refs (§6.8)
// ═══════════════════════════════════════════════════════════════════════════
// Encontrar o wrapper da seção e adicionar details/summary
// A seção tem id="pesquisa" ou label "Ciência" — vamos verificar com regex
replace(
  'Ciência: "Output Hipótese" → "Hipótese do Output"',
  'Output Hipótese',
  'Hipótese do Output'
);

// Tornar a seção de ciência colapsível: envolver o conteúdo interno em <details>
// A estratégia: adicionar <details open> após o h2 da seção de ciência
replace(
  'Ciência: wrapping subtitle → colapsível',
  `<div class="display-subtitle" style="color: #58f27f;">Fundamentos Científicos</div>
          <h2 class="display-6 mg-bottom-large">O que explica por que o método funciona</h2>`,
  `<div class="display-subtitle" style="color: #58f27f;">Fundamentos Científicos</div>
          <details>
          <summary style="cursor:pointer; list-style:none; outline:none;">
            <h2 class="display-6 mg-bottom-large" style="display:inline; cursor:pointer;">O que explica por que o método funciona <span style="font-size:14px; color:#58f27f; font-family:var(--font-mono); margin-left:12px;">▼ ver referências</span></h2>
          </summary>`
);

// Fechar o </details> antes do fim da seção de ciência — vamos localizar o fechamento
// Procurar por um padrão único após os cards de ciência
replace(
  'Ciência: fechar </details> após os cards',
  `<!-- FIM CARDS CIÊNCIA -->
        </div>
      </div>
    </section>

    <!-- 11. OFERTA`,
  `<!-- FIM CARDS CIÊNCIA -->

          <!-- Tabela de referências §6.8 -->
          <div style="margin-top: 32px; padding: 20px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; font-size: 13px; color: #7f8a93;">
            <div style="font-family: var(--font-mono); font-size: 11px; color: #58f27f; margin-bottom: 12px;">REFERÊNCIAS</div>
            <p style="margin-bottom: 8px; line-height: 1.6;">Os conceitos apresentados nesta seção são ilustrações de teorias de aquisição de linguagem e neurociência cognitiva. Resultados individuais variam. Esta seção é de caráter educativo.</p>
            <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
              <li>• <span lang="en">Krashen, S. (1982). <em>Principles and Practice in Second Language Acquisition</em>.</span> Hipótese do Insumo Compreensível.</li>
              <li>• <span lang="en">Swain, M. (1985). Communicative Competence: Some Roles of Comprehensible Input and Comprehensible Output.</span> Hipótese do Output.</li>
              <li>• <span lang="en">Ebbinghaus, H. (1885). <em>Über das Gedächtnis</em>.</span> Curva do esquecimento.</li>
              <li>• <span lang="en">Baddeley, A. (1986). <em>Working Memory</em>.</span> Memória de trabalho e processamento de linguagem.</li>
            </ul>
          </div>
          </details>
        </div>
      </div>
    </section>

    <!-- 11. OFERTA`
);

// ═══════════════════════════════════════════════════════════════════════════
// 3. CTA FINAL — §6.12
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'CTA final: atualizar copy §6.12',
  `Pronto para Começar Sua Jornada?`,
  `Você já entende. Vamos fazer você falar.`
);

// ═══════════════════════════════════════════════════════════════════════════
// 4. Portal 0 — UTM return link
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'Portal 0: adicionar UTM no link de retorno',
  `href="https://lexi-moodle-docker-production.up.railway.app/course/view.php?id=7" target="_blank" rel="noopener noreferrer" class="button is-secondary"`,
  `href="https://lexi-moodle-docker-production.up.railway.app/course/view.php?id=7?utm_source=portal0&utm_medium=moodle&utm_campaign=alpha_return#quiz" target="_blank" rel="noopener noreferrer" class="button is-secondary"`
);

// ═══════════════════════════════════════════════════════════════════════════
// 5. lang="en" em frases em inglês nas cards de ciência
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'Ciência: lang=en em citação Swain (Output Hypothesis)',
  `"Hipótese do Output"`,
  `<span lang="en">"Output Hypothesis"</span> (Hipótese do Output)`
);

// Resultado
writeFileSync(filePath, src, 'utf8');

console.log('\n✅ FASE 1 — Patch de meta + ciência aplicado\n');
console.log('─'.repeat(70));
for (const c of changes) {
  if (c.ok) {
    console.log(`✅ ${c.desc} (${c.n}x)`);
  } else {
    console.log(`⚠️  NOT FOUND: ${c.desc}`);
    if (c.snippet) console.log(`   snippet: "${c.snippet}"`);
  }
}
const ok = changes.filter(c => c.ok).length;
const nok = changes.filter(c => !c.ok).length;
console.log('─'.repeat(70));
console.log(`Total: ${ok} OK, ${nok} não encontrados`);
