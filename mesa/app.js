{
const ZAP = '5592982512101';
const CHAVE = 'fino-pedido', VALIDADE = 5 * 3600e3; // o pedido guardado no celular vence em 5 horas
const $ = id => document.getElementById(id);
const rs = v => v ? 'R$ ' + v.toFixed(2).replace('.', ',') : 'Grátis';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const foto = p => `img/${p.foto || p.id}.webp`;
const opcoes = p => Array.isArray(p.preco) ? p.preco : [['', p.preco]];

// Todos os itens por id
const TODOS = {};
SECOES.forEach(s => s.itens.forEach(p => { TODOS[p.id] = { ...p, extra: s.extra, secao: s.extra ? 'Executivo' : '' }; }));
[...DESTAQUES, FESTIVAL, RODIZIO, ...BEBIDAS].forEach(p => { TODOS[p.id] = p; });
BEBIDAS.forEach(p => { p.semFoto = true; });

// Desenho do cardápio
const fita = (id, nome) => `<h2 style="line-height:0"><svg class="fita" viewBox="0 0 400 74" role="img" aria-label="${nome}">
<path d="M4 66 14 34 62 24 62 58ZM396 66 386 34 338 24 338 58Z" fill="#074460"/><path d="M28 20Q200-8 372 20L364 60Q200 32 36 60Z" fill="${'#0b6a8c'}"/>
<path d="M31 26Q200-2 369 26M36 54Q200 26 364 54" fill="none" stroke="#fff" stroke-width="1.6"/><path id="c-${id}" d="M34 48Q200 20 366 48" fill="none"/>
<text text-anchor="middle"${nome.length > 20 ? ' style="font-size:22px"' : ''}><textPath href="#c-${id}" startOffset="50%">${nome}</textPath></text></svg></h2>`;
const item = p => {
  const ops = opcoes(p);
  return `<button type="button" class="item" data-p="${p.id}"><img src="${foto(p)}" alt="" loading="lazy"><span class="mais" aria-hidden="true">+</span><span class="placa"><span class="cima"><strong class="nome">${p.nome}</strong>${p.desc ? `<span class="desc">${p.desc}</span>` : ''}</span><span class="preco">${ops.map(([n, v]) => `<i>${n ? `<small>${n}</small>` : ''}${rs(v)}</i>`).join('')}</span></span></button>`;
};
$('destaques').innerHTML = DESTAQUES.map(p => `<button type="button" data-p="${p.id}"><img src="${foto(p)}" alt=""><span class="tag">${p.desc}<b>${rs(p.preco)}</b></span><h3>${p.nome}</h3></button>`).join('');
const secao = s => `<section id="${s.id}">${fita(s.id, s.nome)}${s.nota ? `<p class="nota">${s.nota}</p>` : ''}<div class="grade">${s.itens.map(item).join('')}</div>${s.extra ? `<p class="extra">Adicione extra de camarão no seu executivo: 100g <b>${rs(EXTRA.preco)}</b></p>` : ''}</section>`;
const lista = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
$('menu').innerHTML = SECOES.map(secao).join('') +
`<section id="festival" class="festival"><div><div><h2>${FESTIVAL.nome}</h2><p>${FESTIVAL.desc}</p>${lista(FESTIVAL.lista)}<p class="valor">${rs(FESTIVAL.preco)}</p><button type="button" class="ok" data-p="festival">Pedir o festival</button></div><img src="img/festival.webp" alt="Prato do festival com camarões, pastéis e potes de vatapá" loading="lazy"></div></section>
<section id="rodizio" class="rodizio"><h2>${RODIZIO.nome}</h2><div><div class="fotos">${[1, 2, 3, 4, 5, 6].map(n => `<img src="img/r${n}.webp" alt="" loading="lazy">`).join('')}</div>${lista(RODIZIO.lista)}<div><p>Valor único</p><p class="valor">${rs(RODIZIO.preco[0][1])}</p><p>Por pessoa, bebidas à parte</p><p class="kids"><b>Até 3 anos:</b> grátis<br><b>De 4 a 7 anos:</b> metade do valor<br><b>A partir de 8 anos:</b> valor integral</p><button type="button" class="ok" data-p="rodizio">Pedir o rodízio</button></div></div></section>
<section id="bebidas">${fita('bebidas', 'Bebidas')}<div class="beb">${BEBIDAS.map(p => `<button type="button" data-p="${p.id}"><span>${p.nome}</span>${p.aPartir ? 'a partir de ' : ''}${rs(p.preco)}<i class="mais" aria-hidden="true">+</i></button>`).join('')}</div></section>`;

// Atalhos. Não usam o endereço da página, que guarda o número da mesa.
const PARTES = [...SECOES.map(s => [s.id, s.curto || s.nome]), ['festival', 'Festival'], ['rodizio', 'Rodízio'], ['bebidas', 'Bebidas']];
$('nav').innerHTML = PARTES.map(([id, n]) => `<button type="button" data-s="${id}">${n}</button>`).join('');
$('nav').onclick = e => { const b = e.target.closest('button'); if (b) $(b.dataset.s).scrollIntoView(); };
let atual = '';
const marca = () => {
  let id = '';
  PARTES.forEach(([p]) => { if ($(p).getBoundingClientRect().top < 140) id = p; });
  if (id === atual) return;
  atual = id;
  $('nav').querySelectorAll('button').forEach(b => {
    const a = b.dataset.s === id; b.setAttribute('aria-current', a);
    if (a) $('nav').scrollLeft = b.offsetLeft - 60;
  });
};
addEventListener('scroll', marca, { passive: true });

// Pedido guardado neste celular
let pedido = [], mesa = '', nome = '', enviado = false;
try {
  const g = JSON.parse(localStorage.getItem(CHAVE));
  if (g && Date.now() - g.em < VALIDADE) { pedido = g.pedido.filter(l => TODOS[l.id]); mesa = g.mesa || ''; nome = g.nome || ''; enviado = !!g.enviado; }
} catch {}
const guarda = () => { try { localStorage.setItem(CHAVE, JSON.stringify({ em: Date.now(), pedido, mesa, nome, enviado })); } catch {} };

// O QR Code de cada mesa abre a página com #mesa-5 no fim do endereço.
const leMesa = () => {
  const m = location.hash.match(/^#mesa-(\d{1,3})$/);
  if (m) mesa = String(+m[1]);
  $('ola').textContent = mesa ? `Mesa ${mesa}. Toque no prato para pedir` : 'Toque no prato para pedir';
  $('c-mesa').value = mesa;
};
leMesa(); addEventListener('hashchange', leMesa);
$('c-nome').value = nome;

const total = () => pedido.reduce((t, l) => t + l.v * l.q, 0);
const temAPartir = () => pedido.some(l => TODOS[l.id].aPartir);
const txtTotal = () => (temAPartir() ? 'a partir de ' : '') + (total() ? rs(total()) : 'R$ 0,00');
function mostra() {
  const n = pedido.reduce((t, l) => t + l.q, 0);
  $('barra').hidden = !n; $('b-n').textContent = n; $('b-t').textContent = rs(total());
  $('c-lista').innerHTML = pedido.map((l, i) => `<div class="linha"><div>${esc(l.nome)}${l.det ? `<small>${esc(l.det)}</small>` : ''}${l.obs ? `<small>Obs.: ${esc(l.obs)}</small>` : ''}<small>${rs(l.v * l.q)}</small></div><div class="qtd"><button type="button" data-i="${i}" data-d="-1" aria-label="Tirar um ${esc(l.nome)}">−</button><output>${l.q}</output><button type="button" data-i="${i}" data-d="1" aria-label="Mais um ${esc(l.nome)}">+</button></div></div>`).join('');
  $('c-total').textContent = txtTotal();
  $('limpar').hidden = !enviado;
}

// Janela do prato
let p, q = 1;
const grupo = (nomeG, titulo, itens) => `<fieldset><legend>${titulo}</legend>${itens.map(([t, v], i) => `<label class="op"><input type="radio" id="${nomeG}-${i}" name="${nomeG}" value="${i}"${i ? '' : ' checked'}><span>${t}</span>${v === undefined ? '' : rs(v)}</label>`).join('')}</fieldset>`;
const escolha = () => {
  const f = new FormData($('p-form')), ops = opcoes(p), o = ops[+f.get('op') || 0], ex = f.get('ex') === 'on';
  return { v: Math.round((o[1] + (ex ? EXTRA.preco : 0)) * 100) / 100, det: [o[0], p.sabores && p.sabores[+f.get('sab')], ex && EXTRA.nome].filter(Boolean).join(', ') };
};
const conta = () => { $('p-q').textContent = q; const v = escolha().v * q; $('p-add').textContent = `Adicionar ${v ? rs(v) : ''}`; };
function abre(id) {
  p = TODOS[id]; q = 1;
  $('p-foto').hidden = !!p.semFoto; if (!p.semFoto) $('p-foto').src = foto(p);
  $('p-nome').textContent = p.nome;
  $('p-desc').textContent = [p.desc, p.lista && p.lista.join(', ') + '.'].filter(Boolean).join('. ').replace('..', '.');
  const ops = opcoes(p);
  $('p-op').innerHTML = (ops.length > 1 ? grupo('op', 'Escolha', ops) : '') + (p.sabores ? grupo('sab', 'Qual você quer?', p.sabores.map(s => [s])) : '') +
    (p.extra ? `<fieldset><legend>Quer mais camarão?</legend><label class="op"><input type="checkbox" id="ex" name="ex"><span>${EXTRA.nome}</span>+ ${rs(EXTRA.preco)}</label></fieldset>` : '');
  $('p-dica').textContent = p.dica || 'Alguma observação? (opcional)';
  $('p-obs').value = '';
  conta(); $('prato').showModal(); $('prato').scrollTop = 0;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) abre(b.dataset.p); });
$('p-op').onchange = conta;
$('menos').onclick = () => { q = Math.max(1, q - 1); conta(); };
$('mais').onclick = () => { q = Math.min(50, q + 1); conta(); };
let some;
$('p-form').onsubmit = e => {
  e.preventDefault();
  const { v, det } = escolha(), obs = $('p-obs').value.trim(), nomeP = p.nome + (p.secao ? ` (${p.secao})` : '');
  if (enviado) { pedido = []; enviado = false; } // o anterior já foi: começa um pedido novo
  const igual = pedido.find(l => l.id === p.id && l.det === det && l.obs === obs);
  if (igual) igual.q += q; else pedido.push({ id: p.id, nome: nomeP, det, obs, v, q });
  guarda(); mostra(); $('prato').close();
  $('aviso').textContent = `${p.nome} no pedido`; $('aviso').classList.add('on');
  clearTimeout(some); some = setTimeout(() => $('aviso').classList.remove('on'), 1800);
};

// Janela do pedido
$('barra').onclick = () => { $('erro').textContent = ''; $('pedido').showModal(); };
$('c-lista').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const l = pedido[b.dataset.i]; l.q += +b.dataset.d;
  if (l.q < 1) pedido.splice(b.dataset.i, 1);
  enviado = false; guarda(); mostra();
  if (!pedido.length) $('pedido').close();
};
$('c-mesa').oninput = () => { mesa = $('c-mesa').value.replace(/\D/g, ''); $('c-mesa').value = mesa; $('erro').textContent = ''; guarda(); };
$('c-nome').oninput = () => { nome = $('c-nome').value.trim(); guarda(); };
$('enviar').onclick = e => {
  if (!mesa) { e.preventDefault(); $('erro').textContent = 'Escreva o número da sua mesa.'; $('c-mesa').focus(); return; }
  const linhas = pedido.map(l => `${l.q}x ${l.nome}${l.det ? ` - ${l.det}` : ''} | ${rs(l.v * l.q)}${l.obs ? `\n    Obs.: ${l.obs}` : ''}`);
  $('enviar').href = `https://wa.me/${ZAP}?text=${encodeURIComponent(`*PEDIDO DA MESA ${mesa}*${nome ? `\nCliente: ${nome}` : ''}\n\n${linhas.join('\n')}\n\n*Total: ${txtTotal()}*`)}`;
  enviado = true; guarda(); $('limpar').hidden = false;
};
$('limpar').onclick = () => { pedido = []; enviado = false; guarda(); mostra(); $('pedido').close(); };
document.querySelectorAll('dialog').forEach(d => {
  d.querySelector('.x').onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d && e.clientY < d.getBoundingClientRect().top) d.close(); });
});
mostra(); marca();
}
