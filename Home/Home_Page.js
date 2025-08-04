let paginaAtual = 1;
const limitePorPagina = 9;
let totalPaginas = 1;

function criarCard(produto) {
    return `
    <div class="Card">
        <div class="Card_Top">
            <img alt="Img" class="Card_Img" src="${produto.image.includes('placeholder') ? '../img/camisa.png' : produto.image}">
            <div class="Card_Icons">
                <div class="Card_Top_Left">
                    <h3>${produto.rating}</h3>
                    <img alt="Img" src="../img/star.svg">
                </div>
                <div class="Card_Top_Right">
                    <button class="delete" data-id="${produto.id}"><img alt="Bin" src="../img/bin.svg"></button>
                    <a href="../Editar/Editar.html?id=${produto.id}"><img alt="Lapis" src="../img/lapis.svg"></a>
                </div>
            </div>
        </div>
        <div class="Card_Bottom">
            <h2>${produto.name}</h2>
            <h4>${produto.category}</h4>
            <p>${produto.description}</p>
            <h3>R$ ${produto.price.toFixed(2).replace(".", ",")}</h3>
        </div>
    </div>
    `;
}

async function carregarProdutos() {
    // Descobre o total de páginas
    const totalPaginasRequest = await fetch('http://localhost:3000/products?_limit=1');
    totalPaginas = Math.ceil(parseInt(totalPaginasRequest.headers.get('X-Total-Count')) / limitePorPagina);

    // Busca os produtos da página atual
    const url = `http://localhost:3000/products?_limit=${limitePorPagina}&_page=${paginaAtual}`;
    const response = await fetch(url);
    const data = await response.json();
    const produtosContainer = document.getElementById("Produtos");
    produtosContainer.innerHTML = "";
    const produtos = Array.isArray(data) ? data : (data.products || []);
    produtos.forEach(produto => {
        produtosContainer.innerHTML += criarCard(produto);
    });
    adicionarListenersDelete();
    atualizarPaginacao();
}

function adicionarListenersDelete() {
    document.querySelectorAll('.Card button.delete').forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            deletarProduto(id);
        });
    });
}

async function deletarProduto(id) {
    try {
        const response = await fetch(`http://localhost:3000/products/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            carregarProdutos();
        }
    } catch (error) {
        console.error(error);
    }
}

function atualizarPaginacao() {
    const bar = document.querySelector('.Bar');
    // Remove páginas antigas, mantendo apenas as setas
    bar.querySelectorAll('.Pagina').forEach(el => el.remove());

    // Lógica para centralizar a página atual
    let start, end;
    if (totalPaginas <= 5) {
        start = 1;
        end = totalPaginas;
    } else if (paginaAtual <= 3) {
        start = 1;
        end = 5;
    } else if (paginaAtual >= totalPaginas - 2) {
        start = totalPaginas - 4;
        end = totalPaginas;
    } else {
        start = paginaAtual - 2;
        end = paginaAtual + 2;
    }

    // Insere as páginas dinamicamente entre as setas
    const btnTras = document.getElementById("btnTras");
    let refNode = btnTras.nextSibling;
    for (let i = start; i <= end; i++) {
        const pagina = document.createElement('p');
        pagina.className = 'Pagina';
        pagina.id = `pagina${i}`;
        pagina.textContent = i;
        if (i === paginaAtual) {
            pagina.style.backgroundColor = "#1F9B5F";
            pagina.style.color = "#fff";
        }
        pagina.addEventListener("click", () => {
            if (paginaAtual !== i) {
                paginaAtual = i;
                carregarProdutos();
            }
        });
        bar.insertBefore(pagina, refNode);
        refNode = pagina.nextSibling;
    }
}

// Eventos dos botões de seta
document.getElementById("btnTras").addEventListener("click", () => {
    if (paginaAtual > 1) {
        paginaAtual--;
        carregarProdutos();
    }
});

document.getElementById("btnProx").addEventListener("click", () => {
    if (paginaAtual < totalPaginas) {
        paginaAtual++;
        carregarProdutos();
    }
});

document.addEventListener("DOMContentLoaded", carregarProdutos);