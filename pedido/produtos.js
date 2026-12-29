// Taxa de entrega fixa, em reais, somada em todo pedido.
const ENTREGA = 20;

// Produtos do link de pedido. Para mudar preço, foto ou produto, edite só este arquivo.
// un: 'kg' ou 'unidade'. O cliente digita a quantidade que quiser.
// preco: valor de 1 kg ou de 1 unidade. Sem preço, a página mostra "Consulte o valor".
// foto: arquivo dentro da pasta deste site.
const PRODUTOS = [
  { secao: 'Camarões', itens: [
    { id: 'inteiro', nome: 'Camarão inteiro', desc: 'Com casca e cabeça.', preco: 0, un: 'kg', foto: 'img/camarao-inteiro.webp' },
    { id: 'cauda', nome: 'Cauda de camarão', desc: 'Sem cabeça.', preco: 0, un: 'kg', foto: 'img/cauda-de-camarao.webp' },
  ] },
  { secao: 'Congelados', itens: [
    { id: 'saco', nome: 'Saco Frutos do Mar', desc: 'Para 2 pessoas. Você prepara em casa.', preco: 150, un: 'unidade', foto: 'img/saco-frutos-do-mar.webp' },
    { id: 'saithe', nome: 'Filé de bacalhau Saithe', desc: 'Congelado, com pele. Pacote de 1 kg.', preco: 149.99, un: 'kg', foto: 'img/bacalhau-pacote.webp' },
  ] },
];
