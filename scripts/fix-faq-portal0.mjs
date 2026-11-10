import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');
let src = readFileSync(filePath, 'utf8');

const from = `<div class="faq-accordion-content">\n              Sim! Criamos o <strong>Portal 0, O Prólogo</strong>, exatamente para isso. Ele abre direto no nosso ambiente de estudos no Moodle, sem cadastro, sem login e sem cartão de crédito. São 15 minutos com 5 micro-missões práticas para você ver como a metodologia funciona na prática.\n            </div>`;

const to = `<div class="faq-accordion-content">
              Sim. O Portal 0 abre direto no ambiente de estudo, sem login e sem cartão. Não é um nível: é um primeiro contato prático com o método, em cerca de 15 minutos. <a href="https://lexi-moodle-docker-production.up.railway.app/course/view.php?id=7" target="_blank" rel="noopener" style="color: #58f27f;">Acessar o Portal 0 →</a>
            </div>`;

if (src.includes(from)) {
  src = src.replaceAll(from, to);
  writeFileSync(filePath, src, 'utf8');
  console.log('✅ FAQ Portal 0: atualizado com sucesso');
} else {
  // Try without exact whitespace
  const idx = src.indexOf('Portal 0, O Prólogo');
  if (idx !== -1) {
    const ctx = src.slice(Math.max(0, idx - 100), idx + 400);
    console.log('NOT FOUND (exact), context around "Portal 0, O Prólogo":');
    console.log(JSON.stringify(ctx));
  } else {
    console.log('NOT FOUND — "Portal 0, O Prólogo" not in file');
  }
}
