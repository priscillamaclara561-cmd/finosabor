// Cardápio das mesas. Para mudar preço ou prato, edite só este arquivo.
// preco: um número, ou uma lista [opção, preço] quando o prato tem mais de um tamanho ou tipo.
// sabores: escolhas que não mudam o preço.
const SECOES = [
  { id: 'mar', nome: 'Camarões e Frutos do Mar', curto: 'Frutos do Mar', nota: 'Pratos para 2 pessoas', itens: [
    { id: 'alho', nome: 'Camarão Alho e Óleo', preco: [['500g', 69.99], ['1kg', 119.99]] },
    { id: 'empanado', nome: 'Camarão Empanado', desc: '20 unidades', preco: 99.99 },
    { id: 'combo', nome: 'Combo de Camarão', desc: 'Alho e óleo + empanado + arroz + molho rosé e farofa. 2 pessoas', preco: 109.99 },
    { id: 'manteiga', nome: 'Camarão na Manteiga', desc: 'Arroz, macaxeira e farofa. 500g', preco: 99.99 },
    { id: 'risoto', nome: 'Risoto de Camarão', desc: 'Arroz cremoso de camarão', preco: 89.99 },
    { id: 'bobo', nome: 'Bobó ou Moqueca de Camarão', desc: 'Arroz branco e farofa', preco: 99.99, sabores: ['Bobó', 'Moqueca'] },
    { id: 'parmegiano', nome: 'Camarão à Parmegiana', desc: 'Arroz branco e molho do chef', preco: 99.99 },
    { id: 'casquinha', nome: 'Casquinha de Caranguejo', desc: 'Arroz e farofa. 500g', preco: 99.99 },
    { id: 'molho', nome: 'Camarão ao Molho Branco', desc: 'Arroz branco e farofa', preco: 89.99 },
  ] },
  { id: 'ceara', nome: 'Sabores do Ceará', nota: 'Pratos para 2 pessoas ou mais', itens: [
    { id: 'buchada', nome: 'Buchada ou Carneiro', desc: 'Arroz branco e farofa de cuscuz', preco: [['Buchada de Bode', 79.99], ['Carneiro Guisado', 79.99]] },
    { id: 'carnesol', nome: 'Carne de Sol Nordestina', desc: 'Baião, queijo coalho, macaxeira, batata, farofa e vinagrete', preco: 119.99 },
    { id: 'picanha', nome: 'Especial de Picanha', desc: 'Arroz branco, batata frita, vinagrete e farofa', preco: 129.99 },
    { id: 'galinha', nome: 'Galinha Caipira', desc: 'Arroz branco, ovo cozido, macarrão e farofa. A inteira serve 3 a 4 pessoas', preco: [['Inteira', 139.99], ['Meia', 79.99]] },
    { id: 'combocarnes', nome: 'Combo de Carnes do Ceará', desc: 'Picanha + carne de sol, baião, macaxeira, queijo coalho, farofa e vinagrete. 2 pessoas', preco: 119.99 },
    { id: 'mistao', nome: 'Mistão da Fino', desc: 'Picanha, carne de sol, peito de frango e linguiça, arroz, baião, queijo coalho, macaxeira, batata, farofa e vinagrete. 3 a 4 pessoas', preco: 159.99 },
  ] },
  { id: 'execmar', nome: 'Pratos Executivos de Camarão', curto: 'Executivos de Camarão', nota: 'Pratos individuais', extra: true, itens: [
    { id: 'xalho', nome: 'Camarão Alho e Óleo', desc: 'Arroz, farofa e batatas fritas. 100g', preco: 59.99 },
    { id: 'xmanteiga', nome: 'Camarão na Manteiga', desc: 'Arroz, macaxeira, farofa e batata frita', preco: 59.99 },
    { id: 'xempanado', nome: 'Camarão Empanado', desc: 'Arroz, batatas fritas e molho rosé', preco: 59.99 },
    { id: 'xmolho', nome: 'Camarão ao Molho Branco', desc: 'Arroz, farofa e batatas fritas. 100g', preco: 59.99 },
    { id: 'xcarang', nome: 'Carne de Caranguejo', desc: 'Arroz, farofa e batatas fritas', preco: 59.99 },
    { id: 'xdelicias', nome: 'Delícias de Caranguejo', desc: 'Casquinha + patinha, arroz, molho rosé, limão e farofa', preco: 59.99 },
    { id: 'xquarteto', nome: 'Quarteto Fantástico de Camarão', desc: 'Alho e óleo 5, empanado 5, farofa e vatapá', preco: 69.99 },
    { id: 'xmix', nome: 'Mix do Mar Cearense', desc: 'Alho e óleo com carne de caranguejo, arroz, farofa e batatas fritas', preco: 59.99 },
    { id: 'xstrog', nome: 'Strogonoff de Camarão', desc: 'Arroz, farofa e batatas fritas', preco: 59.99 },
  ] },
  { id: 'exec', nome: 'Executivos da Fino', nota: 'Pratos individuais', extra: true, itens: [
    { id: 'ycarnesol', nome: 'Carne de Sol ou Picanha', desc: 'Arroz branco, batatas fritas e farofa', preco: [['Carne de Sol', 59.99], ['Picanha Maturatta 150g', 59.99]] },
    { id: 'ycombo', nome: 'Combo de Carnes', desc: 'Picanha + carne de sol, arroz branco, batatas fritas e farofa', preco: 59.99 },
    { id: 'ystrog', nome: 'Strogonoff', desc: 'Carne ou frango. Arroz branco, batatas fritas e farofa. 150g', preco: 59.99, sabores: ['Carne', 'Frango'] },
    { id: 'ymistao', nome: 'Mistão de Carnes', desc: 'Picanha, carne de sol e peito de frango, arroz branco, batatas fritas e farofa', preco: 59.99 },
    { id: 'yfrango', nome: 'Peito de Frango', desc: 'Grelhado ou empanado. Arroz branco, batatas fritas e farofa. 150g', preco: 59.99, sabores: ['Grelhado', 'Empanado'] },
    { id: 'yparm', nome: 'Picanha à Parmegiana', desc: 'Arroz branco, batatas fritas e farofa', preco: 59.99 },
  ] },
  { id: 'entradas', nome: 'Entradas da Fino', curto: 'Entradas', itens: [
    { id: 'batata', nome: 'Batata ou Macaxeira Frita', desc: 'Porção', preco: 35, sabores: ['Batata frita', 'Macaxeira frita'] },
    { id: 'patinha', nome: 'Patinha de Caranguejo', desc: '12 unidades', preco: 59.99 },
    { id: 'pasteis', nome: 'Pastéis', desc: '12 unidades. Camarão, carne de sol, caranguejo ou queijo', preco: 39.99, sabores: ['Camarão', 'Carne de sol', 'Caranguejo', 'Queijo'] },
    { id: 'bolinhos', nome: 'Bolinhos', desc: '12 unidades. Queijo ou camarão', preco: 39.99, sabores: ['Queijo', 'Camarão'] },
    { id: 'isca', nome: 'Isca de Carne de Sol', desc: 'Fritas + queijo coalho', preco: 69.99 },
    { id: 'recheado', nome: 'Camarão Recheado', desc: '12 unidades. Salmão ou camarão', preco: 69.99, sabores: ['Salmão', 'Camarão'] },
  ] },
];
const DESTAQUES = [
  { id: 'caranguejada', nome: 'Caranguejada Cearense', desc: '4 unidades', preco: 80 },
  { id: 'fantastico', nome: 'Combo Fantástico', desc: '1kg camarão alho e óleo + 3 caranguejos toc toc', preco: 149.99 },
];
const FESTIVAL = { id: 'festival', nome: 'Festival de Camarão', desc: 'Serve 2 pessoas', preco: 149.99,
  lista: ['Camarão ao alho e óleo', 'Camarão empanado', 'Risoto de camarão', 'Penne de camarão (molho branco)', 'Casquinha de caranguejo', 'Vatapá de camarão', 'Pastelzinho de camarão', 'Pastelzinho de caranguejo'] };
const RODIZIO = { id: 'rodizio', foto: 'r1', nome: 'Rodízio de Camarão e Frutos do Mar', desc: 'Servimos à vontade. Bebidas à parte.',
  preco: [['Por pessoa', 69.99], ['Criança de 4 a 7 anos (metade)', 35], ['Criança até 3 anos', 0]],
  lista: ['Camarão empanado', 'Camarão ao alho e óleo', 'Vatapá de camarão', 'Risoto de camarão', 'Espaguete ao alho e óleo com camarão', 'Farofa de camarão', 'Penne com camarão ao molho branco', 'Pastéis de camarão', 'Pastéis de caranguejo', 'Bolinho de camarão'] };
const BEBIDAS = [
  { id: 'agua', nome: 'Água', preco: 6 },
  { id: 'aguagas', nome: 'Água com gás', preco: 7 },
  { id: 'suco', nome: 'Suco 500ml', preco: 25, dica: 'Qual sabor?' },
  { id: 'jarra', nome: 'Suco Jarra 1L', preco: 30, dica: 'Qual sabor?' },
  { id: 'lata', nome: 'Refrigerante Lata', preco: 8, dica: 'Qual refrigerante?' },
  { id: 'drink', nome: 'Drinks Variados', preco: 25, dica: 'Qual drink?' },
  { id: 'caipirinha', nome: 'Caipirinha', preco: 25 },
  { id: 'longneck', nome: 'Cerveja Long Neck', preco: 15, dica: 'Qual marca?' },
  { id: 'amstel600', nome: 'Cerveja Amstel 600ml', preco: 15 },
  { id: 'original600', nome: 'Cerveja Original 600ml', preco: 18 },
  { id: 'heineken600', nome: 'Cerveja Heineken 600ml', preco: 20 },
];
const EXTRA = { nome: 'Extra de camarão 100g', preco: 19.99 };
