/**
 * LexiQuest Fase 0 — Script de Correções Automatizadas
 * Executa todos os fixes bloqueantes em index.astro de forma segura.
 * Uso: node scripts/fase0-fixes.mjs
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');

let src = readFileSync(filePath, 'utf8');
const original = src;

const fixes = [];

function replace(description, from, to) {
  if (!src.includes(from)) {
    fixes.push({ status: 'NOT_FOUND', description, from: from.slice(0, 80) });
    return;
  }
  const count = (src.split(from).length - 1);
  src = src.replaceAll(from, to);
  fixes.push({ status: 'OK', description, count });
}

// ─────────────────────────────────────────────────────────────────────────────
// C0: Logo href="#" → href="/" (não é CTA, mas bloqueia build check)
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C0: Logo href="#" → "/"',
  `<a href="#" class="logo_container w-inline-block"`,
  `<a href="/" class="logo_container w-inline-block"`
);

// ─────────────────────────────────────────────────────────────────────────────
// C1: Remover "De R$ 397/mês" (decisão B2: REMOVER)
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C1: Remover bloco "De R$ 397/mês" com line-through',
  `<div style="font-size: 14px; color: #7f8a93; text-decoration: line-through;">De R$ 397/mês</div>`,
  `<!-- preço riscado removido (decisão B2) -->`
);

// ─────────────────────────────────────────────────────────────────────────────
// C2: Adicionar total R$ 591 ao lado do preço mensal
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C2: Adicionar "Total R$ 591" junto à cobrança trimestral',
  `<div style="font-size: 12px; color: #7f8a93; font-family: var(--font-mono); margin-top: 4px;">Cobrança trimestral (3x R$ 197)</div>`,
  `<div style="font-size: 12px; color: #7f8a93; font-family: var(--font-mono); margin-top: 4px;">Cobrança trimestral · 3x R$ 197 = <strong style="color:#e5e9ec;">R$ 591 no total</strong></div>`
);

// ─────────────────────────────────────────────────────────────────────────────
// C3: Garantia — unificar nome ("Garantia Blindada" → "Garantia de 30 Dias")
//     e corrigir texto para a versão A incondicional (sem condição de participação)
// ─────────────────────────────────────────────────────────────────────────────
// No header_stats bar
replace(
  'C3a: Garantia Blindada no header stats',
  `<div>GARANTIA BLINDADA DE 30 DIAS</div>`,
  `<div>GARANTIA INCONDICIONAL DE 30 DIAS</div>`
);

// No offer box - título
replace(
  'C3b: Garantia Blindada no offer box título',
  `<div style="font-weight: 700; color: #ffffff; font-size: 15px;">Garantia Blindada de 30 Dias</div>`,
  `<div style="font-weight: 700; color: #ffffff; font-size: 15px;">Garantia Incondicional de 30 Dias</div>`
);

// No offer box - texto (versão condicional → versão A incondicional)
replace(
  'C3c: Texto da garantia no offer box → versão A incondicional',
  `Participe das sessões, fale com a AIDA todos os dias e acesse a Arena. Se em 30 dias você sentir que não destravou o início da sua fala, basta enviar uma única mensagem no WhatsApp e devolvemos 100% do seu investimento. Sem perguntas ou letras miúdas.`,
  `Nos primeiros 30 dias, se decidir que não é para você, manda uma mensagem e devolvemos 100%. Sem perguntas, sem condições.`
);

// No FAQ — pergunta de garantia
replace(
  'C3d: FAQ garantia → versão A incondicional',
  `A garantia é incondicional. Se durante os primeiros 30 dias você participar das atividades e achar que o método não está funcionando para você, basta mandar uma única mensagem no WhatsApp e devolveremos 100% do seu dinheiro. O risco é todo nosso.`,
  `Nos primeiros 30 dias, se decidir que não é para você, manda uma mensagem no WhatsApp e devolvemos 100%. Sem perguntas, sem condições. O risco é todo nosso.`
);

// FAQ summary
replace(
  'C3e: FAQ summary "garantia blindada"',
  `<span>Como funciona a garantia blindada de 30 dias?</span>`,
  `<span>Como funciona a garantia de 30 dias?</span>`
);

// ─────────────────────────────────────────────────────────────────────────────
// C4: Placeholders do quiz — remover nomes de exemplo do Gabe
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C4a: Placeholder "Ex: Gabriel Henrique"',
  `placeholder="Ex: Gabriel Henrique"`,
  `placeholder="Ex: Maria Silva"`
);

replace(
  'C4b: Placeholder "Ex: gabriel@email.com"',
  `placeholder="Ex: gabriel@email.com"`,
  `placeholder="Ex: maria@email.com"`
);

// ─────────────────────────────────────────────────────────────────────────────
// C5: "Pergunta aqui..." e "Plano personalizado aqui..." no HTML estático
//     (são preenchidos via JS, mas não podem aparecer como texto renderizável)
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C5a: "Pergunta aqui..." → texto vazio (preenchido por JS)',
  `>Pergunta aqui...</h4>`,
  `><!-- preenchido por JS --></h4>`
);

replace(
  'C5b: "Contexto aqui..." → texto vazio',
  `>Contexto aqui...</p>`,
  `><!-- preenchido por JS --></p>`
);

replace(
  'C5c: "Plano personalizado aqui..." → texto vazio',
  `Plano personalizado aqui...`,
  `<!-- preenchido por JS -->`
);

// ─────────────────────────────────────────────────────────────────────────────
// C6: btn-result-whatsapp — remover href="#" estático (vai ser set por JS)
//     Adicionar aria-disabled e aviso para noscript
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C6: btn-result-whatsapp href="#" → data-href-computed',
  `<a id="btn-result-whatsapp" href="#" target="_blank" rel="noopener noreferrer" class="button is-primary" style="text-decoration: none; padding: 18px 36px; display: inline-block;">`,
  `<a id="btn-result-whatsapp" href="https://wa.me/5511967239791" target="_blank" rel="noopener noreferrer" class="button is-primary" style="text-decoration: none; padding: 18px 36px; display: inline-block;" aria-label="Conversar com Gabe no WhatsApp">`
);

// ─────────────────────────────────────────────────────────────────────────────
// C7: "Acesso Imediato à Arena" → corrigir para fluxo real (aprovação manual)
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C7a: "Acesso Imediato" título do passo 3',
  `<h3 style="font-size: 18px; color: #ffffff; margin-bottom: 8px;">Acesso Imediato à Arena</h3>`,
  `<h3 style="font-size: 18px; color: #ffffff; margin-bottom: 8px;">Receba seu Acesso à Arena</h3>`
);

replace(
  'C7b: PASSO 3 label "ARENA LMS"',
  `<div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 6px;">PASSO 3 · ARENA LMS</div>`,
  `<div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 6px;">PASSO 3 · CONFIRMAÇÃO</div>`
);

replace(
  'C7c: Texto do passo 3 — "Acesso Imediato"',
  `Com a vaga confirmada, você recebe acesso ao Moodle da LexiQuest, configura a AIDA e entra no grupo dos 15 pioneiros.`,
  `Com a vaga aprovada pelo Gabe, você recebe o link de acesso à Arena Moodle, configura a AIDA e entra no grupo dos 15 pioneiros.`
);

// ─────────────────────────────────────────────────────────────────────────────
// C8: "do A1 ao B2" na seção Portais → corrigir para incluir C1 de saída
//     e explicitar que Portal 4 chega a C1
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C8: H2 "do A1 ao B2" → "do A2 ao B2"',
  `<h2 class="display-6 mg-bottom-large">Quatro Portais, do A1 ao B2: você começa onde está</h2>`,
  `<h2 class="display-6 mg-bottom-large">Quatro Portais, do A2 ao B2: você começa onde está</h2>`
);

// ─────────────────────────────────────────────────────────────────────────────
// C9: "voz ultrarrealista" → remover claim não verificável
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C9: "voz ultrarrealista" → "voz por IA"',
  `IA conversacional com voz ultrarrealista. Você treina falar 15 minutos por dia direto no ce`,
  `IA conversacional por voz. Você treina falar 15 minutos por dia direto no ce`
);

// ─────────────────────────────────────────────────────────────────────────────
// C10: "Sotaques globais" — remover claim não verificável de AIDA feature list
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C10: "Sotaques globais" → texto mais factual',
  `<div style="color: #ffffff; font-size: 15px;">Sotaques globais: treine com personas americanas, britânicas e internacionais</div>`,
  `<div style="color: #ffffff; font-size: 15px;">Diferentes personas de conversa para simular contextos variados</div>`
);

// ─────────────────────────────────────────────────────────────────────────────
// C11: Telemetria nos cards de Portal com métricas fabricadas
//      Portal 4 card: "Retenção Ativa: 92% → 98%" e "Latência Média: <0.8s"
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C11a: Retenção Ativa 92%→98% no telemetry card',
  `<span>Retenção Ativa:</span>
                   <span style="color: #c084fc;">92% &rarr; 98%</span>`,
  `<span>Nível:</span>
                   <span style="color: #c084fc;">B2 · Avançado</span>`
);

replace(
  'C11b: Latência Média no telemetry card',
  `<span>Latência Média:</span>
                   <span style="color: #c084fc;"><0.8s (Fluente)</span>`,
  `<span>Foco:</span>
                   <span style="color: #c084fc;">Precisão Executiva</span>`
);

// ─────────────────────────────────────────────────────────────────────────────
// C12: Gráfico de Ebbinghaus — remover números de retenção sem fonte (18% / 92%)
//      Converter em ilustração com aviso explícito
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C12a: Legenda "Sem Repetição Ativa: 18% Retenção" → "Sem Repetição Ativa: queda progressiva"',
  `<span style="width: 12px; height: 2px; background: #ef4444; display: inline-block;"></span> Sem Repetição Ativa: 18% Retenção`,
  `<span style="width: 12px; height: 2px; background: #ef4444; display: inline-block;"></span> Sem Repetição Ativa: queda acentuada`
);

replace(
  'C12b: Legenda "LexiQuest SRS + Fala: 92% Retenção" → ilustrativa',
  `<span style="width: 12px; height: 2px; background: #58f27f; display: inline-block;"></span> LexiQuest SRS + Fala: 92% Retenção`,
  `<span style="width: 12px; height: 2px; background: #58f27f; display: inline-block;"></span> LexiQuest SRS + Fala Ativa: retenção elevada`
);

replace(
  'C12c: Tooltip SVG "92% Retenção Longo Prazo" → "ilustração baseada na Curva de Ebbinghaus"',
  `>92% Retenção Longo Prazo</text>`,
  `>Ilustração: Curva de Ebbinghaus</text>`
);

// Adicionar nota de ilustração abaixo do gráfico SVG
replace(
  'C12d: Adicionar nota de ilustração após SVG chart',
  `</svg>
          </div>
        </div>
      </div>

      <!-- Research Cards Marquee -->`,
  `</svg>
          </div>
          <p style="font-size: 11px; color: #7f8a93; font-family: var(--font-mono); text-align: center; margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.05);">Ilustração baseada na Curva do Esquecimento de Ebbinghaus (1885). Os percentuais são representações qualitativas do modelo, não dados de desempenho da LexiQuest.</p>
        </div>
      </div>

      <!-- Research Cards Marquee -->`
);

// ─────────────────────────────────────────────────────────────────────────────
// C13: Cards de pesquisa — remover stats fabricados atribuídos a pesquisadores
//      4.1× (Swain), 3.4× (Long), <0.9s (Ellis), 92% (Ebbinghaus card)
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C13a: 4.1× atribuído a Swain → refraseado como qualitativo',
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">4.1&times;</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Fixação de Sintaxe Ativa</div></div>`,
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">Output</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Fala Ativa &gt; Input Passivo</div></div>`
);

replace(
  'C13b: 3.4× atribuído a Long → refraseado como qualitativo',
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">3.4&times;</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Mais Engajamento Oral</div></div>`,
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">Recasting</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Maior Engajamento Oral</div></div>`
);

replace(
  'C13c: <0.9s atribuído a Ellis → refraseado',
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;"><0.9s</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Velocidade de Acesso</div></div>`,
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">Chunks</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Acesso Automático à Fala</div></div>`
);

replace(
  'C13d: 80% card Ebbinghaus → refraseado (curva, não dado da LexiQuest)',
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">80%</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Perda em 48h sem SRS</div></div>`,
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">SRS</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Esquecimento Revertido</div></div>`
);

replace(
  'C13e: 92% card Ebbinghaus → refraseado',
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">92%</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Retenção com LexiQuest</div></div>`,
  `<div class="story_card-stat"><div class="story_card-stat-number" style="color: #58f27f; font-weight: 700;">Longo Prazo</div><div class="story_card-stat-label" style="font-size: 11px; color: #7f8a93;">Retenção com Revisão Ativa</div></div>`
);

// Adicionar nota de disclaimer nos cards de pesquisa
replace(
  'C13f: Adicionar nota de disclaimer na seção de pesquisa',
  `<p class="paragraph-small" style="color: #a4b3bf; margin-top: -16px; margin-bottom: 32px; max-width: 65ch;">
            Não inventamos nada do zero. O método da LexiQuest foi construído sobre décadas de pesquisas em aquisição de segunda língua (SLA) e neurociência cognitiva da fala.
          </p>`,
  `<p class="paragraph-small" style="color: #a4b3bf; margin-top: -16px; margin-bottom: 32px; max-width: 65ch;">
            Não inventamos nada do zero. O método da LexiQuest foi construído sobre décadas de pesquisas em aquisição de segunda língua (SLA) e neurociência cognitiva da fala.
          </p>
          <p style="font-size: 11px; color: #7f8a93; font-family: var(--font-mono); margin-top: -20px; margin-bottom: 24px; max-width: 65ch; padding: 10px 14px; border-left: 2px solid rgba(88,242,127,0.3); background: rgba(88,242,127,0.04); border-radius: 0 4px 4px 0;">As citações abaixo são paráfrases das pesquisas originais, não transcrições literais. Resultados de aprendizagem individuais variam. As métricas nos cards são ilustrativas do conceito descrito, não dados de desempenho da LexiQuest.</p>`
);

// ─────────────────────────────────────────────────────────────────────────────
// C14: Oxford/Cambridge/MIT no Moodle FAQ → refraseado
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C14: "Oxford, Cambridge e MIT" no FAQ Moodle → refraseado',
  `O Moodle é a plataforma de aprendizagem mais robusta e utilizada pelas maiores universidades do mundo (como Oxford, Cambridge e MIT). Ele permite rastreamento detalhado de competências, áudios integrados, exercícios interativos e métricas transparentes que plataformas fechadas de curso online não entregam.`,
  `O Moodle é uma das plataformas de aprendizagem mais utilizadas no mundo acadêmico e corporativo. Ele permite rastreamento detalhado de competências, áudios integrados, exercícios interativos e métricas transparentes que plataformas fechadas de curso online não entregam.`
);

// ─────────────────────────────────────────────────────────────────────────────
// C15: "Gabriel Henrique" no footer Contato → manter apenas "o Gabe"
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C15: "Gabriel Henrique" no footer → "Gabe"',
  `Fale diretamente com o Gabriel Henrique no WhatsApp para dúvidas sobre vagas e matrícula na Turma Alpha.`,
  `Fale diretamente com o Gabe no WhatsApp para dúvidas sobre vagas e matrícula na Turma Alpha.`
);

// ─────────────────────────────────────────────────────────────────────────────
// C16: Rodapé — adicionar identificação do fornecedor e links legais (rascunhos)
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C16: Adicionar rodapé legal com [CONFIRMAR] e links de rascunho',
  `<div style="font-family: var(--font-mono); font-size: 12px; color: #7f8a93;">
            &copy; 2026 LexiQuest. Todos os direitos reservados. Feito com excelência para quem quer falar de verdade.
          </div>
          <div style="display: flex; gap: 20px; font-family: var(--font-mono); font-size: 12px;">
            <a href="#portal0" style="color: #58f27f; text-decoration: none;">Portal 0</a>
            <a href="#quiz" style="color: #a4b3bf; text-decoration: none;">Quiz de Nível</a>
            <a href="#faq" style="color: #a4b3bf; text-decoration: none;">FAQ</a>
            <a href="#oferta" style="color: #a4b3bf; text-decoration: none;">Turma Alpha</a>
          </div>`,
  `<div style="font-family: var(--font-mono); font-size: 11px; color: #7f8a93; line-height: 1.6;">
            &copy; 2026 LexiQuest.<br>
            [CONFIRMAR: Razão social e CNPJ] · <a href="mailto:[CONFIRMAR: e-mail de contato]" style="color: #7f8a93;">[CONFIRMAR: e-mail]</a>
          </div>
          <div style="display: flex; gap: 20px; font-family: var(--font-mono); font-size: 12px; flex-wrap: wrap; justify-content: flex-end;">
            <a href="#portal0" style="color: #58f27f; text-decoration: none;">Portal 0</a>
            <a href="#quiz" style="color: #a4b3bf; text-decoration: none;">Quiz</a>
            <a href="#faq" style="color: #a4b3bf; text-decoration: none;">FAQ</a>
            <a href="#oferta" style="color: #a4b3bf; text-decoration: none;">Turma Alpha</a>
            <a href="/privacidade" style="color: #7f8a93; text-decoration: none;">Privacidade</a>
            <a href="/termos" style="color: #7f8a93; text-decoration: none;">Termos</a>
            <a href="/reembolso" style="color: #7f8a93; text-decoration: none;">Reembolso</a>
          </div>`
);

// ─────────────────────────────────────────────────────────────────────────────
// C17: og:image — usar caminho local em vez de URL do Vercel antigo
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C17: og:image URL do antigo Vercel → caminho relativo',
  `<meta property="og:image" content="https://landing-pi-jade-44.vercel.app/synthetic/images/cover_hero.jpg">`,
  `<meta property="og:image" content="https://lexilanding.vercel.app/synthetic/images/cover_hero.jpg">`
);

// ─────────────────────────────────────────────────────────────────────────────
// C18: FAQ pagamento — adicionar [CONFIRMAR] para formas não confirmadas
//      (já menciona "cartão, PIX ou boleto" — confirmar com Gabe)
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C18: FAQ pagamento — adicionar nota [CONFIRMAR]',
  `O investimento da Turma Alpha é de R$ 197/mês no plano trimestral (3x de R$ 197 no cartão de crédito, PIX ou boleto). Menos que o valor de uma pizza por semana para ter acompanhamento humano e IA de ponta.`,
  `O investimento da Turma Alpha é de R$ 197/mês no plano trimestral (total R$ 591). [CONFIRMAR: formas de pagamento aceitas — cartão, PIX, boleto?] Menos que o valor de uma pizza por semana para ter acompanhamento humano e IA de ponta.`
);

// ─────────────────────────────────────────────────────────────────────────────
// C19: FAQ renovação — adicionar [CONFIRMAR]
// ─────────────────────────────────────────────────────────────────────────────
replace(
  'C19: FAQ renovação — adicionar [CONFIRMAR] no valor de renovação',
  `Ao final do ciclo trimestral da Turma Alpha, você terá destravado a fala e avançado pelos Portais. Você poderá optar por renovar com condições especiais de membro fundador para os Portais subsequentes ou seguir praticando de forma autônoma com a metodologia internalizada.`,
  `Ao final do ciclo trimestral da Turma Alpha, você terá destravado a fala e avançado pelos Portais. Você poderá optar por renovar [CONFIRMAR: valor e condições de renovação] ou seguir praticando de forma autônoma com a metodologia internalizada.`
);

// ─────────────────────────────────────────────────────────────────────────────
// RESUMO
// ─────────────────────────────────────────────────────────────────────────────
if (src === original) {
  console.error('❌ Nenhuma alteração foi feita. Verifique os padrões.');
  process.exit(1);
}

writeFileSync(filePath, src, 'utf8');

console.log('\n✅ FASE 0 — Correções aplicadas em index.astro\n');
console.log('─'.repeat(70));

let okCount = 0, notFoundCount = 0;
for (const f of fixes) {
  const icon = f.status === 'OK' ? '✅' : '⚠️ NOT_FOUND';
  const detail = f.status === 'OK' ? `(${f.count}x)` : '';
  console.log(`${icon} [${f.description}] ${detail}`);
  if (f.status === 'OK') okCount++;
  else {
    notFoundCount++;
    console.log(`   Pattern: "${f.from}"`);
  }
}

console.log('─'.repeat(70));
console.log(`Total: ${okCount} aplicados, ${notFoundCount} não encontrados`);
