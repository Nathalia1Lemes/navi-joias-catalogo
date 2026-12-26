/*
  NAVI JOIAS — personalize os dados abaixo.
  1. Troque o número do WhatsApp em whatsappNumber: inclua código do Brasil (55) + DDD + número, sem espaços.
  2. Troque o perfil do Instagram em instagramUrl.
  3. Para cadastrar produtos, copie um objeto dentro da lista products e altere nome, categoria, preço, descrição e imagem.
*/
const whatsappNumber ="5514997520639"; // Exemplo: "5511999999999" — preencha com o número da loja
const instagramUrl = "https://www.instagram.com/navijoias_/";   // Exemplo: "https://www.instagram.com/sualoja/"

const products = [
  {
    id: 1, name: "Anel Cristal Pedraria Oval", category: "aneis", price: "R$ 26,90",
    description: "",
    tag: "",
    image: "Imagens/anel_cristal_pedraria.jpeg"
  },
  {
    id: 2, name: "Pulseira Reta Coração Cravejado Dourado", category: "pulseiras", price: "R$ 42,90",
    description: "",
    tag: "",
    image: "Imagens/Pulseira_coracao_cravejado_dourada.jpeg"
  },
  {
    id: 3, name: "Anel Solitário + Riviera ", category: "aneis", price: "R$ 42,90",
    description: "",
    tag: "Esgotado",
    image: "Imagens/Anel_Riviera.jpeg"
  },
  {
    id: 4, name: "Brinco Onda Cravejado", category: "brincos", price: "R$ 22,90",
    description: "",
    tag: "",
    image: "Imagens/brinco_onda.jpeg"
  },
  {
    id: 5, name: "Pulseira Cravejada Folheada Dourada", category: "pulseiras", price: "R$ 67,90",
    description: "",
    tag: "",
    image: "Imagens/pulseiragotadourada.jpeg"
  },
  {
    id: 6, name: "Colar Premium Esfera", category: "colares", price: "R$ 119,90",
    description: "",
    tag: "",
    image: "Imagens/Colar_premium.jpeg"
  },
  {
    id: 7, name: "Anel Aço Inoxidável Tubo Fino", category: "aneis", price: "R$ 24,50",
    description: "Tamanho 20",
    tag: "",
    image: "Imagens/Anel_redondo.jpeg"
  },
  {
    id: 8, name: "Anel Regulável Cristal Dourado", category: "aneis", price: "R$ 24,99",
    description: "",
    tag: "",
    image: "Imagens/anel_cristal_regulavel_ourado.jpeg"
  },
  {
    id: 9, name: "Conjunto Algema Inspiração Virgina", category: "conjuntos", price: "R$ 49,99",
    description: "",
    tag: "",
    image:"Imagens/Conjunto_virginia.jpeg"
  },
  {
    id: 10, name: "Bracelete Cristal Coração Verde", category: "braceletes", price: "R$ 32,90",
    description: "",
    tag: "",
    image:"Imagens/Bracelete.jpeg"
  },
  {
    id: 11, name: "Brinco Coração Amarelo", category: "brincos", price: "R$ 44,99",
    description: "",
    tag: "",
    image:"Imagens/Brinco_Coracao_amarelo.jpeg"
  },
  {
    id: 12, name: "Escapulário Religioso", category: "colares", price: "R$ 59,99",
    description: "",
    tag: "",
    image:"Imagens/escapulario.jpeg"
  },
  {
    id: 13, name: "Brinco Trio Coração", category: "brincos", price: "R$ 28,90",
    description: "",
    tag: "",
    image:"Imagens/brincocoracaotrio.jpeg"
  },
  {
    id: 14, name: "Anel Solitário Fino com Pedra Quadrada", category: "aneis", price: "R$ 20,99",
    description: "",
    tag: "",
    image:"Imagens/Anel_Solitario_fino.jpeg"
  },
  {
    id: 15, name: "Brinco Longo Ponto de Luz", category: "brincos", price: "R$ 22,50",
    description: "",
    tag: "",
    image:"Imagens/Brinco_longo_dourado.jpeg"
  },
  {
    id: 16, name: "Bracelete Flexível Oval Verde", category: "braceletes", price: "R$ 32,90",
    description: "",
    tag: "",
    image:"Imagens/bracelete_verde.jpeg"
  },
  {
    id: 17, name: "Anel Cristal Oval Vermelho", category: "aneis", price: "R$ 25,99",
    description: "",
    tag: "",
    image:"Imagens/Anel_vermelho.jpeg"
  },
  {
    id: 18, name: "Brinco Coração Cristal Click", category: "brincos", price: "R$ 26,90",
    description: "",
    tag: "",
    image:"Imagens/brinco_coracao_cristal.jpeg"
  },
  {
    id: 19, name: "Cordão Baiano Dourado", category: "colares", price: "R$ 42,90",
    description: "",
    tag: "",
    image:"Imagens/colarbaiano.jpeg"
  },
  {
    id: 20, name: "Pulseira Cravejada Folheada Prata", category: "pulseiras", price: "R$ 79,99",
    description: "",
    tag: "",
    image:"Imagens/pulseiragotaprata.jpeg"
  },
  {
    id: 21, name: "Conjunto Coração Dourado", category: "conjuntos", price: "R$ 49,99",
    description: "",
    tag: "",
    image:"Imagens/conjuntocoracao.jpeg"
  },
  {
    id: 22, name: "Brinco Ponto de Luz", category: "brincos", price: "R$ 16,90",
    description: "",
    tag: "",
    image:"Imagens/brincopontodeluz.jpeg"
  },
  {
    id: 23, name: "Brinco Trio Esfera Prata", category: "brincos", price: "R$ 47,90",
    description: "",
    tag: "",
    image:"Imagens/Brinco_trio_esfera_prata.jpeg"
  },
  {
    id: 24, name: "Anel Duplo Cristal Solitário Prata", category: "aneis", price: "R$ 29,90",
    description: "",
    tag: "",
    image:"Imagens/Anel_duplo_cravejado_prata.jpeg"
  },
  {
    id: 25, name: "Pingente Menino Riviera Colorido", category: "pingentes", price: "R$ 9,90",
    description: "",
    tag: "",
    image:"Imagens/Pingente_menino.jpeg"
  },
  {
    id: 26, name: "Anel Aço Inoxidável Coração Vazado", category: "aneis", price: "R$ 18,00",
    description: "Tamanho 14",
    tag: "",
    image:"Imagens/Anel_coração_vazado.jpeg"
  },
  {
    id: 27, name: "Anel Solitário Coração Amarelo", category: "aneis", price: "R$ 22,50",
    description: "Tamanho 21",
    tag: "",
    image:"Imagens/Anel_coração_amarelo.jpeg"
  },
  {
    id: 28, name: "Anel Letra Cravejado Regulável - Prata", category: "aneis", price: "R$ 25,00",
    description: "Letra M - Tamanho 17 / Letra B - Tamanho 17",
    tag: "",
    image:"Imagens/Anel_letra_M.jpeg"
  },
  {
    id: 29, name: "Escapulario Nossa Senhora", category: "colares", price: "R$ 59,99",
    description: "",
    tag: "",
    image:"Imagens/escapulariodourado.jpeg"
  },
  {
    id: 30, name: "Anel Pizza - Prata", category: "aneis", price: "R$ 22,25",
    description: "Tamanho 24",
    tag: "",
    image:"Imagens/Anel_pizza_prata.jpeg"
  },
  {
    id: 31, name: "Anel Coração Cravejado - Prata", category: "aneis", price: "R$ 19,99",
    description: "Tamanho 19",
    tag: "",
    image:"Imagens/Anel_coração_prata.jpeg"
  },
  {
    id: 32, name: "Pulseira Trevo Preto", category: "pulseiras", price: "R$ 34,99",
    description: "",
    tag: "",
    image:"Imagens/pulseiratrevopreto.jpeg"
  },
  {
    id: 33, name: "Brinco Alongado Zircônia - Prata", category: "brincos", price: "25,00",
    description: "",
    tag: "",
    image:"Imagens/Brinco Brilho Prata.jpeg"
  },
  {
    id: 34, name: "Colar Riviera Aço Inoxidável", category: "colares", price: "52,90",
    description: "",
    tag: "",
    image:"Imagens/Colar riviera.jpeg"
  },
  {
    id: 35, name: "Colar Espirito Santo", category: "colares", price: "36,99",
    description: "",
    tag: "",
    image:"Imagens/colarespirito.jpeg"
  },
  {
    id: 36, name: "Pulseira Riviera Aço Inoxidável", category: "pulseiras", price: "39,99",
    description: "",
    tag: "",
    image:"Imagens/Pulseira Riviera.jpeg"
  },
  {
    id: 37, name: "Conjunto Inspiração SW", category: "conjuntos", price: "54,99",
    description: "",
    tag: "",
    image:"Imagens/Cunjunto Pedra.jpeg"
  },
  {
    id: 38, name: "Anel Folheado Coração Prata", category:"aneis", price: "47,99",
    description: "",
    tag: "",
    image:"Imagens/anelcoracaoprata.jpeg"
  },
  {
    id: 39, name: "Pulseira Hand Chain Estrela", category:"pulseiras", price: "35,99",
    description: "",
    tag: "",
    image:"Imagens/Pulseira_dedos1.jpeg"
  },
    {
    id: 40, name: "Brinco Argola Cravejado", category:"brincos", price: "38,99",
    description: "",
    tag: "",
    image:"Imagens/brincoclick.jpeg"
  },
    {
    id: 41, name: "Pulseira de Mão Folheada Prata", category:"pulseiras", price: "29,99",
    description: "",
    tag: "",
    image:"Imagens/pulseirademaoprata.jpeg"
  },
    {
    id: 42, name: "Bracelete Inspiração Dourado", category:"braceletes", price: "42,90",
    description: "",
    tag: "",
    image:"Imagens/braceletedourado.jpeg"
  },
    {
    id: 43, name: "Brinco Folheado Flor Cereja", category:"brincos", price: "30,99",
    description: "",
    tag: "",
    image:"Imagens/Brincovermelho.jpeg"
  },
    {
    id: 44, name: "Conjunto Brelete + Anel", category:"braceletes", price: "66,99",
    description: "",
    tag: "",
    image:"Imagens/conjuntobracelete.jpeg"
  }
];

const categoryNames = {
  colares: "Colares", brincos: "Brincos", aneis: "Anéis", pulseiras: "Pulseiras", conjuntos: "Conjuntos", braceletes:"Braceletes", relogios:"Relogios"
};

function makeWhatsAppUrl(product) {
  const message = product
    ? `Olá, Navi Joias! Tenho interesse na peça "${product.name}" (${product.price}). Poderia me passar mais informações?`
    : "Olá, Navi Joias! Gostaria de conhecer o catálogo e saber mais sobre as peças.";
  const number = whatsappNumber.replace(/\D/g, "");
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;
}


function renderProducts(category = "todos") {
  const grid = document.getElementById("productGrid");

  const filtered = category === "todos"
    ? products
    : products.filter(p => p.category === category);

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          style="cursor: zoom-in;"
        >
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
      </div>

      <div class="product-info">
        <p class="product-category">
          ${categoryNames[product.category] || product.category}
        </p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${product.price}</span>
          <a class="product-buy" href="${makeWhatsAppUrl(product)}" target="_blank" rel="noopener">
            Tenho interesse ↗
          </a>
        </div>
      </div>
    </article>
  `).join("");

  // Ativa o clique nas imagens
  grid.querySelectorAll(".product-image").forEach(img => {
    img.addEventListener("click", function() {
      abrirImagem(this.src, this.alt);
    });
  });
}


// ABRIR IMAGEM AMPLIADA
function abrirImagem(imagem, nome) {
  const modal = document.getElementById("imagemModal");
  const imagemAmpliada = document.getElementById("imagemAmpliada");

  imagemAmpliada.src = imagem;
  imagemAmpliada.alt = nome;

  modal.classList.add("ativo");
  document.body.style.overflow = "hidden";
}


// ABRIR IMAGEM AMPLIADA
function abrirImagem(imagem, nome) {
  const modal = document.getElementById("imagemModal");
  const imagemAmpliada = document.getElementById("imagemAmpliada");

  if (!modal || !imagemAmpliada) return;

  imagemAmpliada.src = imagem;
  imagemAmpliada.alt = nome;

  modal.classList.add("ativo");
  document.body.style.overflow = "hidden";
}

// FECHAR IMAGEM
function fecharImagem() {
  const modal = document.getElementById("imagemModal");

  if (!modal) return;

  modal.classList.remove("ativo");
  document.body.style.overflow = "";
}

// FECHAR CLICANDO FORA DA IMAGEM
const modalImagem = document.getElementById("imagemModal");

if (modalImagem) {
  modalImagem.addEventListener("click", function(event) {
    if (event.target === this) {
      fecharImagem();
    }
  });
}

// FECHAR PRESSIONANDO ESC
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    fecharImagem();
  }
});



document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

function setSocialLinks() {
  const whatsappLinks = ["whatsappMain", "whatsappFooter"];
  whatsappLinks.forEach(id => document.getElementById(id).href = makeWhatsAppUrl());
  ["instagramMain", "instagramFooter"].forEach(id => {
    const link = document.getElementById(id);
    link.href = instagramUrl || "https://www.instagram.com/";
    if (!instagramUrl) link.title = "Edite instagramUrl no arquivo script.js para colocar o perfil da Navi Joias.";
  });
}
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
menuToggle.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
setSocialLinks();


document.getElementById("imagemModal").addEventListener("click", function(event) {
    if (event.target === this) {
        fecharImagem();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        fecharImagem();
    }
});
