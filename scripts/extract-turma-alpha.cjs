const fs = require('fs');

const file = 'C:/Users/Usuario/Downloads/Turma Alpha LexiQuest _ Destrave sua fala em inglês.html';
const html = fs.readFileSync(file, 'utf8');

// Extract the body or main sections
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (bodyMatch) {
  // strip style/script
  let clean = bodyMatch[1].replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  // Print sections
  const sections = [...clean.matchAll(/<(header|section|footer|div\s+class="[^"]*")[^>]*>([\s\S]*?)<\/\1>/gi)];
  console.log('Sections in Turma Alpha file:', sections.length);
  // print text length
  console.log('Clean text length:', clean.length);
  fs.writeFileSync('landing/scripts/turma-alpha-clean.html', clean);
  console.log('Saved to landing/scripts/turma-alpha-clean.html');
}
