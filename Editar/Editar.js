const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const url = `http://localhost:3000/products/${id}`;

const nomeInput = document.getElementById('nome');
const precoInput = document.getElementById('preco');
const imagemInput = document.getElementById('imagem');
const descricaoInput = document.getElementById('descricao');
const categoriasInput = document.getElementById('categorias');
const avaliacaoInput = document.getElementById('avaliacao');

async function carregarProduto() {
  try {
    const response = await fetch(url);
    const produto = await response.json();

    nomeInput.value = produto.name;
    precoInput.value = produto.price;
    imagemInput.value = produto.image;
    descricaoInput.value = produto.description;
    categoriasInput.value = produto.category;
    avaliacaoInput.value = produto.rating;
  } 
    catch (err) {
    console.error('Erro ao carregar produto:', err);
  }
}

async function salvarProduto() {
    const dadosAtualizados = {
    name: nomeInput.value,
    price: parseFloat(precoInput.value),
    image: imagemInput.value,
    description: descricaoInput.value,
    category: categoriasInput.value.split(','),
    rating: parseFloat(avaliacaoInput.value)
  };

  try {
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dadosAtualizados)
    });

    const resultado = await response.json();
    console.log('Produto atualizado:', resultado);
  } catch (err) {
    console.error('Erro ao atualizar produto:', err);
  }
}

document.getElementById('salvar').addEventListener('click', salvarProduto);

carregarProduto();


