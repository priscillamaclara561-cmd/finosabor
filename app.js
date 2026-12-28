{
const ZAP = '5592999718899';
const FECHADO = 0; // domingo
const ABRE = 18, FECHA = 23;

const $ = id => document.getElementById(id);
const zap = texto => `https://wa.me/${ZAP}?text=${encodeURIComponent(texto)}`;
const limpa = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const seguro = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);

// Pratos, preços e fotos: ficam no bloco "dados" do index.html.
const CATEGORIAS = [
  ['mar', 'Frutos do mar'], ['festival', 'Festival'], ['rodizio', 'Rodízio'], ['entradas', 'Entradas'],
  ['ceara', 'Sabores do Ceará'], ['exec-mar', 'Executivos de camarão'], ['exec', 'Executivos da Fino'], ['bebidas', 'Bebidas'],
];
const salvos = JSON.parse($('dados').textContent);
let dados = salvos;
const LOGO = 'img/logo.webp';
const fotoOk = f => /^(img\/[\w.-]+|\/_blob\/[\w-]+)$/.test(f || '') ? f : LOGO;
const textoPadrao = {}, fotoPadrao = {};
document.querySelectorAll('[data-t]').forEach(e => { textoPadrao[e.dataset.t] ??= e.textContent; });
document.querySelectorAll('[data-f]').forEach(e => { fotoPadrao[e.dataset.f] = e.getAttribute('src'); });
const texto = k => dados.textos[k] || textoPadrao[k] || '';
const completa = s => s.replace(/\{([\w-]+)\}/g, (_, k) => texto(k));
function preenche() {
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = texto(e.dataset.t); });
  document.querySelectorAll('[data-f]').forEach(e => { const f = fotoOk(dados.fotos[e.dataset.f] || fotoPadrao[e.dataset.f]); if (e.getAttribute('src') !== f) e.src = f; });
  document.querySelectorAll('[data-zap]').forEach(e => { e.href = zap(completa(e.dataset.zap)); });
}
preenche();

// Data e hora de Manaus, mesmo que o aparelho esteja em outro fuso.
function agora() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Manaus', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { data: `${p.year}-${p.month}-${p.day}`, hora: +p.hour };
}
const diaSemana = iso => { const [a, m, d] = iso.split('-').map(Number); return new Date(a, m - 1, d).getDay(); };

// Capa e preço do dia
{
  const { data, hora } = agora(), dia = diaSemana(data);
  if (dia !== FECHADO) {
    $('aberto').textContent = hora >= FECHA ? 'Encerrado por hoje. Segunda a sábado, das 18h às 23h' : 'Hoje, das 18h às 23h';
  } else $('aberto').textContent = 'Fechado aos domingos. Segunda a sábado, das 18h às 23h';
}
// Vídeo da capa: toca sozinho e responde ao toque. Se o aparelho bloquear o vídeo,
// entra a imagem animada, que roda em qualquer navegador.
{
  const video = $('video-prato'), anima = $('capa-animada');
  let rodando = false, espera;
  const mostra = () => {
    $('tocar-texto').textContent = rodando ? 'Pausar' : 'Assistir';
    $('tocar').setAttribute('aria-label', rodando ? 'Pausar vídeo' : 'Assistir ao vídeo');
    $('tocar-icone').setAttribute('d', rodando ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z');
  };
  const reserva = () => {
    clearTimeout(espera);
    if (!rodando || video.currentTime > 0 && !video.paused) return;
    video.pause();
    anima.src = 'img/capa-animada.webp';
    anima.hidden = false;
  };
  const toca = () => {
    rodando = true; mostra();
    if (anima.src) { anima.hidden = false; return; }
    video.muted = true;
    clearTimeout(espera);
    espera = setTimeout(reserva, 2000);
    const p = video.play();
    if (p) p.catch(reserva);
  };
  const para = () => { rodando = false; clearTimeout(espera); video.pause(); anima.hidden = true; mostra(); };
  document.querySelector('.capa').addEventListener('click', e => { if (!e.target.closest('a')) rodando ? para() : toca(); });
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { video.autoplay = false; para(); } else toca();
}

// Cardápio
let ativa = 'mar';
const nomeCat = id => CATEGORIAS.find(c => c[0] === id)[1];
const visiveis = () => dados.pratos.filter(p => !p.oculto);
const precos = p => completa(p.preco).split('|').map(x => x.trim()).filter(Boolean);
const htmlPreco = p => precos(p).map(x => `<b>${seguro(x)}</b>`).join('');
function desenha() {
  const q = limpa($('busca').value.trim());
  const lista = visiveis().filter(p => q ? limpa(p.nome + ' ' + p.desc + ' ' + nomeCat(p.cat)).includes(q) : p.cat === ativa);
  $('abas').innerHTML = CATEGORIAS.map(([id, nome]) => `<button type="button" data-id="${id}" aria-pressed="${!q && id === ativa}">${nome}</button>`).join('');
  $('conta').textContent = lista.length ? `${lista.length} ${lista.length === 1 ? 'opção' : 'opções'}${q ? ' na busca' : ''}` : 'Nenhum prato encontrado. Tente outra palavra.';
  $('grade').innerHTML = lista.map(p => `<button type="button" class="prato" data-n="${seguro(p.id)}"><img src="${fotoOk(p.foto)}"${fotoOk(p.foto) === LOGO ? ' class="sem-foto"' : ''} alt="" width="506" height="506" loading="lazy"><span><strong>${seguro(p.nome)}</strong>${p.desc ? `<i>${seguro(p.desc)}</i>` : ''}<span class="custo">${htmlPreco(p)}</span></span></button>`).join('');
}
$('abas').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const x = $('abas').scrollLeft; ativa = b.dataset.id; $('busca').value = ''; desenha();
  $('abas').scrollLeft = x; $('abas').querySelector(`[data-id="${ativa}"]`).focus({ preventScroll: true });
};
$('busca').oninput = desenha;
document.querySelectorAll('[data-cat]').forEach(a => a.addEventListener('click', () => { ativa = a.dataset.cat; $('busca').value = ''; desenha(); }));
$('grade').onclick = e => {
  const b = e.target.closest('.prato'); if (!b) return;
  const p = dados.pratos.find(x => x.id === b.dataset.n);
  $('j-foto').src = fotoOk(p.foto); $('j-foto').className = fotoOk(p.foto) === LOGO ? 'sem-foto' : ''; $('j-cat').textContent = nomeCat(p.cat); $('j-nome').textContent = p.nome; $('j-desc').textContent = p.desc; $('j-preco').innerHTML = htmlPreco(p);
  $('j-zap').href = zap(`Olá! Vi no site e quero pedir: ${p.nome} (${nomeCat(p.cat)}). Está disponível?`);
  $('janela').showModal();
};
$('j-fechar').onclick = () => $('janela').close();
$('janela').onclick = e => { if (e.target === $('janela')) $('janela').close(); };
desenha();

// Reserva: monta a mensagem e abre o WhatsApp
$('r-data').min = agora().data;
$('r-hora').innerHTML = '<option value="">Escolha</option>' + Array.from({ length: (FECHA - ABRE) * 2 - 1 }, (_, i) => `${ABRE + (i >> 1)}:${i % 2 ? '30' : '00'}`).map(h => `<option>${h}</option>`).join('');
$('r-pessoas').oninput = () => { $('r-pessoas').value = $('r-pessoas').value.replace(/\D/g, ''); };
// O iPhone mostra o campo de data vazio, sem texto: enquanto não há data, aparece "Escolha".
const dataVazia = () => $('campo-data').classList.toggle('vazio', !$('r-data').value);
$('r-data').addEventListener('input', dataVazia); $('r-data').addEventListener('change', dataVazia); dataVazia();
function confere() {
  const d = $('r-data').value;
  if (!$('r-nome').value.trim()) return ['r-nome', 'Escreva seu nome.'];
  if (!d) return ['r-data', 'Escolha a data.'];
  if (d < agora().data) return ['r-data', 'Essa data já passou.'];
  if (diaSemana(d) === FECHADO) return ['r-data', 'Não abrimos aos domingos. Escolha outro dia.'];
  if (!$('r-hora').value) return ['r-hora', 'Escolha o horário.'];
  if (!+$('r-pessoas').value) return ['r-pessoas', 'Digite quantas pessoas vão.'];
}
$('enviar').onclick = e => {
  const erro = confere();
  $('erro').textContent = erro ? erro[1] : '';
  if (erro) { e.preventDefault(); $(erro[0]).focus(); return; }
  const obs = $('r-obs').value.trim();
  $('enviar').href = zap(`Olá! Quero reservar uma mesa no Fino Sabor Cearense.\nNome: ${$('r-nome').value.trim()}\nData: ${$('r-data').value.split('-').reverse().join('/')}\nHorário: ${$('r-hora').value}\nPessoas: ${+$('r-pessoas').value}${obs ? '\nObservação: ' + obs : ''}`);
};
$('form-reserva').onsubmit = e => { e.preventDefault(); $('enviar').click(); };

}
