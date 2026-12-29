// Taxa de entrega fixa, em reais, somada em todo pedido.
const ENTREGA = 20;

// Produtos do link de pedido. Para mudar preço, foto ou produto, edite só este arquivo.
// un: 'kg' ou 'unidade'. O cliente digita a quantidade que quiser.
// por: texto depois do preço, quando não for "o kg" nem "cada".
// preco: valor de 1 kg ou de 1 unidade. Com 0, a página mostra "Consulte o valor".
// tamanhos: [id, tamanho, preço] de cada um, no lugar de preco.
// foto: arquivo dentro da pasta deste site.
const PRODUTOS = [
  { secao: 'Camarões', itens: [
    { id: 'file', nome: 'Filé de camarão', desc: 'Sem casca e sem cabeça.', un: 'kg', foto: 'img/file-camarao.webp',
      tamanhos: [['file-p', 'P', 70], ['file-m', 'M', 79.99], ['file-g', 'G', 90], ['file-gg', 'GG', 100]] },
    { id: 'cauda', nome: 'Cauda de camarão', desc: 'Com casca, sem cabeça.', un: 'kg', foto: 'img/cauda-camarao.webp',
      tamanhos: [['cauda-m', 'M', 70], ['cauda-g', 'G', 90]] },
    { id: 'inteiro', nome: 'Camarão inteiro médio', preco: 49.99, un: 'kg', foto: 'img/camarao-inteiro-medio.webp' },
  ] },
  { secao: 'Caranguejo', itens: [
    { id: 'caranguejo', nome: 'Caranguejo pré-cozido, pacote com 5', preco: 70, un: 'unidade', por: 'pacote', foto: 'img/caranguejo-pre-cozido.webp' },
    { id: 'patinha', nome: 'Patinha de caranguejo', preco: 100, un: 'kg', foto: 'img/patinha-caranguejo.webp' },
    { id: 'carne', nome: 'Carne de caranguejo', preco: 74.99, un: 'kg', foto: 'img/carne-caranguejo.webp' },
  ] },
  { secao: 'Peixes', itens: [
    { id: 'saithe', nome: 'Bacalhau Saithe', preco: 149.99, un: 'kg', foto: 'img/bacalhau-saithe.webp' },
    { id: 'pargo', nome: 'Filé de pargo', preco: 100, un: 'kg', foto: 'img/file-pargo.webp' },
    { id: 'cavala', nome: 'Cavala em postas', preco: 80, un: 'kg', foto: 'img/cavala-postas.webp' },
  ] },
  { secao: 'Frutos do mar', itens: [
    { id: 'polvo', nome: 'Polvo', preco: 100, un: 'kg', foto: 'img/polvo.webp' },
    { id: 'lula', nome: 'Lula em anéis', preco: 80, un: 'kg', foto: 'img/lula-aneis.webp' },
    { id: 'paella', nome: 'Kit paella', desc: 'Polvo, camarão, mexilhão, lula e peixe.', preco: 100, un: 'kg', foto: 'img/kit-paella.webp' },
    { id: 'saco', nome: 'Saco Frutos do Mar', desc: 'Para 2 pessoas.', preco: 150, un: 'unidade', foto: 'img/saco-frutos-do-mar.webp' },
  ] },
];
