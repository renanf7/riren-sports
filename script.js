// Lista de produtos
// Cada produto tem várias imagens: se a primeira não carregar, o código tenta a próxima.
// A última (pasta img/) é uma imagem sua, caso queira baixar e usar localmente.
var produtos = [
  {
    nome: "Bola de Futebol de Campo Profissional",
    preco: 180,
    categoria: "futebol",
    imagens: [
      "img/bola.jpg",
      "https://unsplash.com/photos/C64fclQF3Cc/download?force=true&w=600",
      "https://unsplash.com/photos/ZBZStqTOXFU/download?force=true&w=600",
      "https://unsplash.com/photos/adcyN9XhzwY/download?force=true&w=600"
    ]
  },
  {
    nome: "Kit Uniforme de Jogo",
    preco: 120,
    categoria: "uniformes",
    imagens: [
      "img/uniforme.jpg",
      "https://unsplash.com/photos/zZKYttOrB0Y/download?force=true&w=600",
      "https://unsplash.com/photos/lQpFRPrepQ8/download?force=true&w=600",
      "https://unsplash.com/photos/AvGIpReokFM/download?force=true&w=600"
    ]
  },
  {
    nome: "Coletes de Treino",
    preco: 250,
    categoria: "futebol",
    imagens: [
      "img/coletes.jpg",
      "https://unsplash.com/photos/SfCiU3xdap0/download?force=true&w=600",
      "https://unsplash.com/photos/Lmr1lmZunu8/download?force=true&w=600",
      "https://unsplash.com/photos/z1gNxguQblg/download?force=true&w=600"
    ]
  },
  {
    nome: "Luvas de Goleiro",
    preco: 190,
    categoria: "acessorios",
    imagens: [
      "img/luvas.jpg",
      "https://unsplash.com/photos/Wtx4cku85Pg/download?force=true&w=600",
      "https://unsplash.com/photos/AQSfmgxGMEA/download?force=true&w=600",
      "https://unsplash.com/photos/Zjcf_V3DPVI/download?force=true&w=600"
    ]
  },
  {
    nome: "Kit Cones e Agilidade",
    preco: 170,
    categoria: "treino",
    imagens: [
      "img/cones.jpg",
      "https://unsplash.com/photos/OHTYE1XUBQo/download?force=true&w=600",
      "https://unsplash.com/photos/SfCiU3xdap0/download?force=true&w=600",
      "https://unsplash.com/photos/z1gNxguQblg/download?force=true&w=600"
    ]
  },
  {
    nome: "Camisa Térmica",
    preco: 89,
    categoria: "uniformes",
    imagens: [
      "img/camisa.jpg",
      "https://unsplash.com/photos/rbANExeyApc/download?force=true&w=600",
      "https://unsplash.com/photos/2dKKKbUjh1Y/download?force=true&w=600",
      "https://unsplash.com/photos/35wSr4-dXnU/download?force=true&w=600"
    ]
  },
  {
    nome: "Mochila Esportiva",
    preco: 149,
    categoria: "acessorios",
    imagens: [
      "img/mochila.jpg",
      "https://unsplash.com/photos/43xpOwurMEI/download?force=true&w=600",
      "https://unsplash.com/photos/OYqSDS-CDjI/download?force=true&w=600",
      "https://unsplash.com/photos/UWkCguB75-E/download?force=true&w=600"
    ]
  },
  {
    nome: "Kit Elásticos e Hand Grips",
    preco: 79,
    categoria: "treino",
    imagens: [
      "img/elasticos.jpg",
      "https://unsplash.com/photos/4KX0FQqOGl4/download?force=true&w=600",
      "https://unsplash.com/photos/Mzu7qcmP5tk/download?force=true&w=600",
      "https://unsplash.com/photos/Mzu7qcmP5tk/download?force=true&w=600"
    ]
  }
];

// Troca a imagem por outra da lista quando a primeira falha
function trocarImagem(img, lista) {
  if (lista.length > 0) {
    var proxima = lista.shift();
    img.onerror = function () {
      trocarImagem(img, lista);
    };
    img.src = proxima;
  }
}

// Formata o preço: 180 -> R$ 180,00
function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// Mostra os produtos na tela (filtrando por categoria)
function mostrarProdutos(categoria) {
  var lista = document.getElementById("lista-produtos");
  lista.innerHTML = "";

  for (var i = 0; i < produtos.length; i++) {
    var p = produtos[i];

    if (categoria == "todos" || p.categoria == categoria) {
      var card = document.createElement("div");
      card.className = "card";

      var img = document.createElement("img");
      img.alt = p.nome;
      img.src = p.imagens[0];
      img.setAttribute("data-restantes", p.imagens.slice(1).join("|"));
      img.onerror = function () {
        var restantes = this.getAttribute("data-restantes");
        if (restantes != "") {
          var lista2 = restantes.split("|");
          var proxima = lista2.shift();
          this.setAttribute("data-restantes", lista2.join("|"));
          this.src = proxima;
        }
      };

      var nome = document.createElement("h3");
      nome.textContent = p.nome;

      var preco = document.createElement("p");
      preco.className = "preco";
      preco.textContent = formatarPreco(p.preco);

      var botao = document.createElement("button");
      botao.className = "botao";
      botao.textContent = "Pedir orçamento";
      botao.setAttribute("data-nome", p.nome);
      botao.onclick = function () {
        pedirOrcamento(this.getAttribute("data-nome"));
      };

      card.appendChild(img);
      card.appendChild(nome);
      card.appendChild(preco);
      card.appendChild(botao);
      lista.appendChild(card);
    }
  }
}

// Filtro por categoria
function filtrar(categoria, botaoClicado) {
  var botoes = document.getElementsByClassName("filtro");
  for (var i = 0; i < botoes.length; i++) {
    botoes[i].classList.remove("ativo");
  }
  botaoClicado.classList.add("ativo");
  mostrarProdutos(categoria);
}

// Clique nas categorias: vai para os produtos e aplica o filtro
function irParaCategoria(categoria) {
  var botao = document.getElementById("filtro-" + categoria);
  filtrar(categoria, botao);
  document.getElementById("produtos").scrollIntoView();
}

// Preenche o campo "Produto de interesse" do formulário
function preencherSelect() {
  var select = document.getElementById("produto");
  for (var i = 0; i < produtos.length; i++) {
    var opcao = document.createElement("option");
    opcao.value = produtos[i].nome;
    opcao.textContent = produtos[i].nome;
    select.appendChild(opcao);
  }
}

// Botão de orçamento: leva o usuário até o formulário
function pedirOrcamento(nomeProduto) {
  document.getElementById("produto").value = nomeProduto;
  document.getElementById("contato").scrollIntoView();
}

// Envio do formulário (apenas mostra uma mensagem)
function enviarFormulario(evento) {
  evento.preventDefault();
  var nome = document.getElementById("nome").value;
  document.getElementById("resposta").textContent =
    "Obrigado, " + nome + "! Recebemos seu pedido e entraremos em contato.";
  document.getElementById("formulario").reset();
}

// Início
preencherSelect();
mostrarProdutos("todos");
