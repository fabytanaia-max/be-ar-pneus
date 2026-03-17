/* global document, IntersectionObserver */
const content = {
  brand: 'Be Ar Pneus',
  eyebrow: 'São Vicente, Cabo Verde',
  headline: 'Pneus e baterias com atendimento rápido e confiável.',
  subheadline:
    'Encontre as melhores opções para o seu carro e fale com a equipa da Be Ar Pneus em poucos cliques.',
  heroOffer: 'Oferta da semana: revisão e orientação de pneus com resposta rápida por telefone.',
  primaryCta: 'Ligar para pedir cotação',
  finalTitle: 'Precisa de cotação rápida para o seu veículo?',
  finalText: 'Ligue agora e receba orientação rápida para pneus, baterias e serviços.',
  finalCta: 'Ligar agora',
  contactLine: 'Tel: +238 2323629 | Email: bearpneus@gmail.com | Mindelo, São Vicente',
  footer: 'Be Ar Pneus - São Vicente, Cabo Verde',
  phoneNumber: '+2382323629',
  badges: ['Pneus', 'Baterias', 'Serviços auto', 'Cotação rápida'],
  services: [
    {
      title: 'Venda de pneus',
      text: 'Opções para diferentes marcas e segmentos, com orientação por medida e utilização.',
    },
    {
      title: 'Baterias automóveis',
      text: 'Solução para troca rápida de bateria, com recomendação adequada ao seu veículo.',
    },
    {
      title: 'Acessórios auto',
      text: 'Produtos complementares para segurança, conforto e manutenção preventiva do veículo.',
    },
    {
      title: 'Apoio técnico',
      text: 'Atendimento para ajudar a escolher o melhor custo-benefício para o seu caso.',
    },
  ],
  popular: [
    {
      title: 'Pneus turismo (cidade)',
      text: 'Opções para uso diário com foco em conforto e economia.',
    },
    {
      title: 'Pneus estrada',
      text: 'Modelos para maior estabilidade em deslocações frequentes.',
    },
    {
      title: 'Pneus para carga leve',
      text: 'Resistência para trabalho e uso mais intenso.',
    },
    {
      title: 'Bateria de arranque',
      text: 'Soluções de bateria para diferentes tipos de viatura.',
    },
  ],
  catalog: [
    {
      title: 'Pneus para cidade',
      text: 'Conforto e economia para utilização diária urbana.',
    },
    {
      title: 'Pneus para estrada',
      text: 'Mais estabilidade e durabilidade para viagens frequentes.',
    },
    {
      title: 'Pneus para carga',
      text: 'Resistência para trabalho intenso e maior vida útil.',
    },
    {
      title: 'Baterias de partida',
      text: 'Modelos para diferentes cilindradas e perfis de uso.',
    },
  ],
  brands: ['Bridgestone', 'Michelin', 'Goodyear', 'Hankook', 'Pirelli', 'Outras marcas'],
  offers: [
    {
      title: 'Campanha de pneus em destaque',
      text: 'Conjunto de opções promocionais com condições especiais de compra.',
    },
    {
      title: 'Bateria com oferta de verificação',
      text: 'Troca de bateria com avaliação inicial para maior segurança.',
    },
    {
      title: 'Pacote de manutenção preventiva',
      text: 'Recomendações para reduzir desgaste e aumentar a durabilidade dos pneus.',
    },
  ],
  benefits: [
    {
      title: 'Atendimento local rápido',
      text: 'Resposta ágil para quem precisa resolver o veículo sem perder tempo.',
    },
    {
      title: 'Foco em segurança',
      text: 'Recomendações alinhadas ao uso real e às condições de estrada.',
    },
    {
      title: 'Cotação sem complicação',
      text: 'Processo simples por chamada, com orientação objetiva.',
    },
    {
      title: 'Relação custo-benefício',
      text: 'Ajudamos a escolher a melhor opção conforme orçamento e necessidade.',
    },
  ],
  localProof: [
    {
      title: 'Atendimento em Mindelo',
      text: 'Negócio local com contacto direto para resolver rápido.',
    },
    {
      title: 'Canal direto com a equipa',
      text: 'Ligação imediata para tirar dúvidas e fechar a melhor opção.',
    },
    {
      title: 'Comunicação ativa em campanhas',
      text: 'A marca mantém publicações frequentes com foco em revisão e segurança.',
    },
  ],
  testimonials: [
    {
      title: 'Cliente local',
      text: '"Fui atendido rápido e saí com a solução certa para o meu carro."',
    },
    {
      title: 'Motorista profissional',
      text: '"Boa orientação na escolha dos pneus e atendimento objetivo."',
    },
    {
      title: 'Cliente recorrente',
      text: '"Sempre volto pela rapidez e pela confiança no atendimento."',
    },
  ],
};

function setText(key, value) {
  const el = document.querySelector(`[data-text="${key}"]`);
  if (el) el.textContent = value;
}

function renderPills() {
  const root = document.getElementById('hero-badges');
  if (!root) return;
  root.innerHTML = '';
  content.badges.forEach((item) => {
    const tag = document.createElement('span');
    tag.className = 'badge-pill';
    tag.textContent = item;
    root.appendChild(tag);
  });
}

function renderCards(id, items) {
  const root = document.getElementById(id);
  if (!root) return;
  root.innerHTML = '';
  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<h3>${item.title}</h3><p>${item.text}</p>`;
    root.appendChild(card);
  });
}

function renderBrands() {
  const root = document.getElementById('brands-list');
  if (!root) return;
  root.innerHTML = '';
  content.brands.forEach((item) => {
    const chip = document.createElement('span');
    chip.className = 'brand-chip';
    chip.textContent = item;
    root.appendChild(chip);
  });
}

function bindCallLinks() {
  document.querySelectorAll('.call-link').forEach((el) => {
    el.setAttribute('href', `tel:${content.phoneNumber}`);
  });
}

function initReveal() {
  const blocks = document.querySelectorAll('.section, .hero-copy, .hero-card');
  if (!blocks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  blocks.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

function init() {
  setText('brand', content.brand);
  setText('eyebrow', content.eyebrow);
  setText('headline', content.headline);
  setText('subheadline', content.subheadline);
  setText('primaryCta', content.primaryCta);
  setText('finalTitle', content.finalTitle);
  setText('finalText', content.finalText);
  setText('finalCta', content.finalCta);
  setText('footer', content.footer);

  const heroOffer = document.getElementById('hero-offer');
  if (heroOffer) heroOffer.textContent = content.heroOffer;

  const contactLine = document.getElementById('contact-line');
  if (contactLine) contactLine.textContent = content.contactLine;

  bindCallLinks();
  renderPills();
  renderCards('services-list', content.services);
  renderCards('popular-list', content.popular);
  renderCards('catalog-list', content.catalog);
  renderBrands();
  renderCards('offers-list', content.offers);
  renderCards('benefits-list', content.benefits);
  renderCards('local-proof-list', content.localProof);
  renderCards('testimonials-list', content.testimonials);
  initReveal();
}

document.addEventListener('DOMContentLoaded', init);
