'use strict';

// Configuração demonstrativa. Substituir somente após validação pela empresa.
const CONFIG = {
  businessName: 'Zero Grau',
  whatsappNumber: '554497112514', // Número fornecido para TESTE do protótipo; confirmar o formato antes da publicação.
  address: '',
  openingDays: [1, 2, 3, 4, 5, 6], // Segunda a sábado
  deliveryStart: '11:00',
  serviceEnd: '14:00',
  fees: { santoInacio: 3, oasis: 5 },
  demoMode: true
};

const products = [
  { id: 'marmita-a', name: 'Marmita do dia', category: 'Marmitex', description: 'Exemplo de composição de refeição individual. Conteúdo oficial a confirmar.', price: 24.90, emoji: '🍱', tone: 'tone-a' },
  { id: 'refeicao-a', name: 'Prato executivo', category: 'Refeições', description: 'Exemplo de prato individual. Ingredientes e acompanhamentos a confirmar.', price: 29.90, emoji: '🍛', tone: 'tone-b' },
  { id: 'porcao-a', name: 'Porção para compartilhar', category: 'Porções', description: 'Exemplo de porção. Tamanho e composição oficial a confirmar.', price: 32.00, emoji: '🍟', tone: 'tone-c' },
  { id: 'lanche-a', name: 'Lanche da casa', category: 'Lanches', description: 'Exemplo ilustrativo de lanche. Ingredientes oficiais a confirmar.', price: 22.00, emoji: '🥪', tone: 'tone-d' },
  { id: 'marmita-b', name: 'Marmita especial', category: 'Marmitex', description: 'Exemplo de opção de marmita. Disponibilidade a confirmar.', price: 27.90, emoji: '🍲', tone: 'tone-f' },
  { id: 'feijoada-marmita-p', name: 'Marmitex de feijoada — P', category: 'Feijoada de sábado', description: 'Feijoada, arroz, couve refogada com bacon, banana frita, pernil assado e farofa. Tamanho pequeno.', price: 19.90, emoji: '🍲', tone: 'tone-a', menuSupplied: true, saturdayOnly: true },
  { id: 'feijoada-marmita-m', name: 'Marmitex de feijoada — M', category: 'Feijoada de sábado', description: 'Feijoada, arroz, couve refogada com bacon, banana frita, pernil assado e farofa. Tamanho médio.', price: 24.90, emoji: '🍲', tone: 'tone-b', menuSupplied: true, saturdayOnly: true },
  { id: 'feijoada-marmita-g', name: 'Marmitex de feijoada — G', category: 'Feijoada de sábado', description: 'Feijoada, arroz, couve refogada com bacon, banana frita, pernil assado e farofa. Tamanho grande.', price: 28.90, emoji: '🍲', tone: 'tone-c', menuSupplied: true, saturdayOnly: true },
  { id: 'feijoada-pura', name: 'Feijoada pura', category: 'Feijoada de sábado', description: '1 marmitex grande com feijoada.', price: 32.90, emoji: '🥘', tone: 'tone-d', menuSupplied: true, saturdayOnly: true },
  { id: 'kit-separadinho', name: 'Kit separadinho', category: 'Feijoada de sábado', description: '1 marmitex média de feijoada, 1 marmitex pequena de arroz branco e 4 minis de couve, farofa, banana frita e carne de porco.', price: 73.90, emoji: '🍱', tone: 'tone-e', menuSupplied: true, saturdayOnly: true },
  { id: 'kit-tradicional-2-pecas', name: 'Kit tradicional — 2 peças', category: 'Feijoada de sábado', description: '1 marmitex grande de feijoada e 1 marmitex grande com arroz por baixo, couve, banana, farofa e carne de porco.', price: 54.90, emoji: '🍛', tone: 'tone-f', menuSupplied: true, saturdayOnly: true },
  { id: 'pepsi-original-200', name: 'Pepsi Original — 200 ml', category: 'Bebidas', description: 'Pepsi Original, volume 200 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 3.50, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'pepsi-black-200', name: 'Pepsi Black — 200 ml', category: 'Bebidas', description: 'Pepsi Black, volume 200 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 3.50, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'guarana-original-200', name: 'Guaraná Antarctica Original — 200 ml', category: 'Bebidas', description: 'Guaraná Antarctica Original, volume 200 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 3.50, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'guarana-zero-200', name: 'Guaraná Antarctica Zero — 200 ml', category: 'Bebidas', description: 'Guaraná Antarctica Zero, volume 200 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 3.50, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-cola-200', name: 'Coca-Cola — 200 ml', category: 'Bebidas', description: 'Coca-Cola, volume 200 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 4.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-zero-200', name: 'Coca-Cola Zero — 200 ml', category: 'Bebidas', description: 'Coca-Cola Zero, volume 200 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 4.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'guarana-350', name: 'Guaraná Antarctica — 350 ml', category: 'Bebidas', description: 'Guaraná Antarctica, volume 350 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 6.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'funada-tubaina-350', name: 'Funada Tubaina — 350 ml', category: 'Bebidas', description: 'Funada Tubaina, volume 350 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 6.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-cola-350', name: 'Coca-Cola — 350 ml', category: 'Bebidas', description: 'Coca-Cola, volume 350 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 6.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-zero-350', name: 'Coca-Cola Zero — 350 ml', category: 'Bebidas', description: 'Coca-Cola Zero, volume 350 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 6.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'sprite-350', name: 'Sprite — 350 ml', category: 'Bebidas', description: 'Sprite, volume 350 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 6.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'fanta-laranja-350', name: 'Fanta Laranja — 350 ml', category: 'Bebidas', description: 'Fanta Laranja, volume 350 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 6.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-cola-600', name: 'Coca-Cola — 600 ml', category: 'Bebidas', description: 'Coca-Cola, volume 600 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 8.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-zero-600', name: 'Coca-Cola Zero — 600 ml', category: 'Bebidas', description: 'Coca-Cola Zero, volume 600 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 8.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'funada-tubaina-600', name: 'Funada Tubaina — 600 ml', category: 'Bebidas', description: 'Funada Tubaina, volume 600 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 5.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'funada-tubaina-zero-600', name: 'Funada Tubaina Zero — 600 ml', category: 'Bebidas', description: 'Funada Tubaina Zero, volume 600 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 5.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-cola-1l', name: 'Coca-Cola — 1 litro', category: 'Bebidas', description: 'Coca-Cola, volume 1 litro. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 10.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-zero-1l', name: 'Coca-Cola Zero — 1 litro', category: 'Bebidas', description: 'Coca-Cola Zero, volume 1 litro. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 10.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-cola-2l', name: 'Coca-Cola — 2 litros', category: 'Bebidas', description: 'Coca-Cola, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 15.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'coca-zero-2l', name: 'Coca-Cola Zero — 2 litros', category: 'Bebidas', description: 'Coca-Cola Zero, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 15.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'pepsi-twist-black-2l', name: 'Pepsi Twist Black — 2 litros', category: 'Bebidas', description: 'Pepsi Twist Black, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 12.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'pepsi-tradicional-2l', name: 'Pepsi Tradicional — 2 litros', category: 'Bebidas', description: 'Pepsi Tradicional, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 12.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'pepsi-black-zero-2l', name: 'Pepsi Black Zero — 2 litros', category: 'Bebidas', description: 'Pepsi Black Zero, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 12.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'guarana-2l', name: 'Guaraná Antarctica — 2 litros', category: 'Bebidas', description: 'Guaraná Antarctica, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 12.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'guarana-zero-2l', name: 'Guaraná Antarctica Zero — 2 litros', category: 'Bebidas', description: 'Guaraná Antarctica Zero, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 12.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'rio-branco-abacaxi-2l', name: 'Rio Branco Abacaxi — 2 litros', category: 'Bebidas', description: 'Rio Branco Abacaxi, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 10.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'rio-branco-guarana-2l', name: 'Rio Branco Guaraná — 2 litros', category: 'Bebidas', description: 'Rio Branco Guaraná, volume 2 litros. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 10.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'agua-tonica-350', name: 'Água Tônica — 350 ml', category: 'Bebidas', description: 'Água Tônica, volume 350 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 5.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'agua-gas-500', name: 'Água com gás — 500 ml', category: 'Bebidas', description: 'Água com gás, volume 500 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 4.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
  { id: 'agua-sem-gas-500', name: 'Água sem gás — 500 ml', category: 'Bebidas', description: 'Água sem gás, volume 500 ml. Preço transcrito do cardápio de bebidas enviado pela Zero Grau; confirmar qualquer atualização antes da publicação.', price: 4.00, emoji: '🥤', tone: 'tone-e', menuSupplied: true },
];

const state = {
  category: 'Todos',
  query: '',
  cart: [],
  mode: '',
  step: 0,
  form: {},
  message: ''
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function initWelcomeIntro() {
  const screen = $('#welcomeScreen');
  const enterButton = $('#enterSite');
  if (!screen || !enterButton) return;

  let dismissed = false;
  let removeTimer;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    screen.classList.add('is-leaving');
    removeTimer = window.setTimeout(() => {
      screen.remove();
      $('.site-header .brand')?.focus({ preventScroll: true });
    }, 580);
  };

  enterButton.addEventListener('click', dismiss);

  // A abertura é breve, mas não desaparece enquanto o visitante estiver usando seu botão.
  const autoDismiss = () => {
    if (dismissed) return;
    if (screen.contains(document.activeElement)) {
      window.setTimeout(autoDismiss, 900);
      return;
    }
    dismiss();
  };
  window.setTimeout(autoDismiss, 2800);
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function renderProducts() {
  const grid = $('#productGrid');
  const filtered = products.filter(product => {
    const categoryMatch = state.category === 'Todos' || product.category === state.category;
    const queryMatch = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(state.query.toLowerCase());
    return categoryMatch && queryMatch;
  });
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">Não encontramos produtos com esse termo. Tente outra pesquisa.</div>';
    return;
  }
  grid.innerHTML = filtered.map(product => `
    <article class="product-card ${product.saturdayOnly ? 'product-card-saturday' : ''}">
      <div class="product-art ${product.tone}"><span class="food-emoji" aria-hidden="true">${product.emoji}</span><span class="illustration-caption">${product.category === 'Bebidas' ? 'VOLUME NO NOME DO ITEM' : (product.menuSupplied ? 'REPRESENTAÇÃO ILUSTRATIVA' : 'IMAGEM ILUSTRATIVA')}</span></div>
      <div class="product-info">
        <div class="product-topline"><span class="product-category">${escapeHTML(product.category)}</span><span class="demo-product-tag ${product.menuSupplied ? 'menu-source-tag' : ''}">${product.menuSupplied ? 'ARTE ENVIADA' : 'EXEMPLO'}</span></div>
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-bottom"><span class="product-price">${money(product.price)}<small>${product.menuSupplied ? 'conforme cardápio enviado' : 'valor demonstrativo'}</small></span><button class="add-product" data-add="${product.id}" aria-label="Adicionar ${escapeHTML(product.name)} ao pedido">+</button></div>
        ${product.saturdayOnly ? '<span class="saturday-only-note">Exclusivo de sábado · data sujeita à confirmação</span>' : ''}
      </div>
    </article>`).join('');
}

function cartCount() { return state.cart.reduce((sum, item) => sum + item.qty, 0); }
function cartSubtotal() { return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
function updateCartUI() {
  const count = cartCount();
  const floating = $('#floatingCart');
  floating.hidden = count === 0;
  $('#floatingCount').textContent = count;
  $('#floatingSubtotal').textContent = money(cartSubtotal());
  $('#cartSubtotal').textContent = money(cartSubtotal());
  const container = $('#cartItems');
  if (!state.cart.length) {
    container.innerHTML = '<div class="cart-empty"><span>▢</span>Seu pedido ainda está vazio.<br>Escolha algum produto do cardápio.</div>';
    return;
  }
  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-art ${item.tone}">${item.emoji}</div>
      <div><h4>${escapeHTML(item.name)}</h4><small>${money(item.price)} · ${item.menuSupplied ? 'conforme cardápio enviado' : 'valor demonstrativo'}</small><div class="quantity-control"><button data-qty="${item.id}" data-delta="-1" aria-label="Diminuir quantidade">−</button><span>${item.qty}</span><button data-qty="${item.id}" data-delta="1" aria-label="Aumentar quantidade">+</button></div></div>
      <div><div class="cart-item-price">${money(item.price * item.qty)}</div><button class="remove-item" data-remove="${item.id}">Remover</button></div>
    </div>`).join('');
}

function addProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const existing = state.cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...product, qty: 1 });
  updateCartUI();
  showToast(`${product.name} adicionado ao pedido.`);
}

function changeQuantity(id, delta) {
  const item = state.cart.find(product => product.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(product => product.id !== id);
  updateCartUI();
}

function openCart() {
  $('#cartBackdrop').hidden = false;
  document.body.classList.add('modal-open');
  $('#closeCart').focus();
}
function closeCart() {
  $('#cartBackdrop').hidden = true;
  document.body.classList.remove('modal-open');
}

function openOrder(mode = '') {
  if (mode) state.mode = mode;
  else state.mode = '';
  state.step = 0;
  state.form = {};
  $('#orderModal').hidden = false;
  document.body.classList.add('modal-open');
  renderOrderStep();
  window.setTimeout(() => $('[data-close-modal]')?.focus(), 40);
}
function closeOrder() {
  $('#orderModal').hidden = true;
  document.body.classList.remove('modal-open');
}

const modeLabels = { delivery: 'Delivery', pickup: 'Retirada na lanchonete', dinein: 'Consumo no restaurante' };
const modeIcons = { delivery: '⌂', pickup: '▣', dinein: '⌁' };

function renderOrderStep() {
  const content = $('#orderContent');
  const footer = $('#modalFooter');
  const progress = $('#progressFill');
  const steps = state.mode ? 3 : 4;
  const progressPercent = state.mode ? [0, 50, 100][state.step] : [0, 33, 66, 100][state.step];
  progress.style.width = `${progressPercent}%`;

  if (!state.mode) {
    $('#orderTitle').innerHTML = 'Monte sua <em>solicitação.</em>';
    content.innerHTML = `
      <div class="flow-step-label">ETAPA 1 · MODALIDADE</div><h3 class="flow-title">Como deseja receber?</h3><p class="flow-description">Escolha uma opção. O formulário mostrará somente as informações necessárias para esse atendimento.</p>
      <div class="mode-options">
        <button class="mode-option" data-choose-mode="delivery"><span class="mode-icon">⌂</span><b>Receber em casa</b><small>Delivery com endereço e taxa de entrega.</small></button>
        <button class="mode-option" data-choose-mode="pickup"><span class="mode-icon">▣</span><b>Retirar na Zero Grau</b><small>Escolha quando pretende buscar.</small></button>
        <button class="mode-option" data-choose-mode="dinein"><span class="mode-icon">⌁</span><b>Consumir no restaurante</b><small>Antecipe produtos e solicite uma mesa.</small></button>
      </div>`;
    footer.innerHTML = '<span class="modal-footer-note">Protótipo demonstrativo. Nenhum pedido real será enviado.</span><button class="button button-dark" data-close-modal>Fechar</button>';
    return;
  }

  $('#orderTitle').innerHTML = `${modeLabels[state.mode]} <em>· solicitação</em>`;
  if (state.step === 0) renderProductsStep(content, footer);
  else if (state.step === 1) renderDetailsStep(content, footer);
  else renderReviewStep(content, footer);
}

function renderProductsStep(content, footer) {
  const selectedItems = state.cart.map(item => `<div class="review-row"><span>${item.qty} × ${escapeHTML(item.name)}</span><b>${money(item.price * item.qty)}</b></div>`).join('') || '<p class="form-help">Nenhum produto adicionado ainda. Você pode escolher no cardápio principal ou continuar com uma solicitação sem produtos antecipados.</p>';
  content.innerHTML = `
    <div class="flow-step-label">ETAPA 1 DE 3 · PRODUTOS</div><h3 class="flow-title">O que gostaria de pedir?</h3><p class="flow-description">Adicione produtos pelo cardápio da página ou confira sua seleção abaixo. Em uma reserva de mesa, os produtos podem ser opcionais.</p>
    <div class="review-card"><h4>Itens selecionados</h4><div class="review-items">${selectedItems}</div><div class="review-total"><span>Subtotal demonstrativo</span><b>${money(cartSubtotal())}</b></div></div>
    <div class="inline-alert info">Os itens e preços deste protótipo são exemplos, não representam o cardápio ou os valores oficiais da Zero Grau.</div>
    ${state.mode === 'dinein' ? `<div class="form-field"><label class="radio-card"><input type="checkbox" id="wantsTable" ${state.form.wantsTable === false ? '' : 'checked'}> Também quero solicitar uma mesa.</label><span class="form-help">A disponibilidade da mesa será confirmada pela equipe.</span></div>` : ''}`;
  footer.innerHTML = `<button class="back-step" data-back-mode>← Alterar modalidade</button><span class="modal-footer-note">Você poderá revisar tudo antes de enviar.</span><button class="button button-accent" data-next-step>Continuar <span>→</span></button>`;
}

function renderDetailsStep(content, footer) {
  const common = `
    <div class="form-field"><label for="customerName">Seu nome *</label><input id="customerName" name="customerName" autocomplete="name" placeholder="Como podemos chamar você?" value="${escapeHTML(state.form.customerName || '')}" required></div>
    <div class="form-field"><label for="desiredDate">Data desejada *</label><input id="desiredDate" name="desiredDate" type="date" value="${escapeHTML(state.form.desiredDate || todayISO())}" required><span class="form-help">Atendimento de segunda a sábado; domingo fechado.</span></div>
    <div class="form-field"><label for="desiredTime">Horário desejado *</label><input id="desiredTime" name="desiredTime" type="time" min="11:00" max="14:00" step="60" value="${escapeHTML(state.form.desiredTime || '12:00')}" required><span class="form-help">Entre 11h e 14h. O horário solicitado depende de confirmação.</span></div>`;
  let specific = '';
  if (state.mode === 'delivery') {
    specific = `
      <div class="form-field"><label for="region">Localidade *</label><select id="region" name="region" required><option value="">Selecione sua região</option><option value="santo" ${state.form.region === 'santo' ? 'selected' : ''}>Santo Inácio</option><option value="oasis" ${state.form.region === 'oasis' ? 'selected' : ''}>Condomínio Oasis</option><option value="santaines" ${state.form.region === 'santaines' ? 'selected' : ''}>Santa Inês — consultar</option><option value="other" ${state.form.region === 'other' ? 'selected' : ''}>Outra localidade — consultar</option></select></div>
      <div class="form-field"><label for="street">Rua / endereço *</label><input id="street" name="street" autocomplete="street-address" placeholder="Nome da rua ou local" value="${escapeHTML(state.form.street || '')}" required></div>
      <div class="form-field"><label for="number">Número *</label><input id="number" name="number" placeholder="Nº" value="${escapeHTML(state.form.number || '')}" required></div>
      <div class="form-field"><label for="neighborhood">Bairro / condomínio *</label><input id="neighborhood" name="neighborhood" placeholder="Bairro" value="${escapeHTML(state.form.neighborhood || '')}" required></div>
      <div class="form-field"><label for="complement">Complemento</label><input id="complement" name="complement" placeholder="Casa, bloco, apartamento..." value="${escapeHTML(state.form.complement || '')}"></div>
      <div class="form-field full"><label for="reference">Ponto de referência</label><input id="reference" name="reference" placeholder="Próximo a..." value="${escapeHTML(state.form.reference || '')}"></div>
      <div class="form-field full"><span class="field-label">Forma de pagamento *</span><div class="radio-row">
        <label class="radio-card"><input type="radio" name="payment" value="PIX" ${state.form.payment === 'PIX' ? 'checked' : ''} required> PIX</label>
        <label class="radio-card"><input type="radio" name="payment" value="Cartão na entrega" ${state.form.payment === 'Cartão na entrega' ? 'checked' : ''}> Cartão na entrega</label>
        <label class="radio-card"><input type="radio" name="payment" value="Dinheiro" ${state.form.payment === 'Dinheiro' ? 'checked' : ''}> Dinheiro</label>
      </div></div>
      <div class="form-field full conditional-block" id="changeBlock" ${state.form.payment === 'Dinheiro' ? '' : 'hidden'}><span class="field-label">Precisa de troco?</span><div class="radio-row"><label class="radio-card"><input type="radio" name="changeNeeded" value="Não" ${state.form.changeNeeded === 'Não' ? 'checked' : ''}> Não</label><label class="radio-card"><input type="radio" name="changeNeeded" value="Sim" ${state.form.changeNeeded === 'Sim' ? 'checked' : ''}> Sim</label></div><div class="form-field" id="changeForBlock" ${state.form.changeNeeded === 'Sim' ? '' : 'hidden'} style="margin-top:10px"><label for="changeFor">Troco para quanto?</label><input id="changeFor" name="changeFor" inputmode="decimal" placeholder="Ex.: R$ 50,00" value="${escapeHTML(state.form.changeFor || '')}"></div></div>
      <div class="inline-alert info" id="feeHint">Selecione a localidade para visualizar a taxa informada ou consultar a equipe.</div>`;
  } else if (state.mode === 'pickup') {
    specific = `<div class="inline-alert info">Retirada no estabelecimento: não será adicionada taxa de delivery. As formas de pagamento para retirada devem ser confirmadas com a equipe.</div><div class="form-field full"><label for="pickupNote">Observações (opcional)</label><textarea id="pickupNote" name="pickupNote" placeholder="Alguma informação para a equipe?">${escapeHTML(state.form.pickupNote || '')}</textarea></div>`;
  } else {
    specific = `
      <div class="form-field"><label for="peopleCount">Quantidade de pessoas *</label><input id="peopleCount" name="peopleCount" type="number" min="1" max="30" value="${escapeHTML(state.form.peopleCount || '2')}" required></div>
      <div class="form-field full"><span class="field-label">Também deseja solicitar uma mesa?</span><div class="radio-row"><label class="radio-card"><input type="radio" name="wantsTableDetail" value="Sim" ${state.form.wantsTableDetail !== 'Não' ? 'checked' : ''}> Sim, gostaria de reservar</label><label class="radio-card"><input type="radio" name="wantsTableDetail" value="Não" ${state.form.wantsTableDetail === 'Não' ? 'checked' : ''}> Não, apenas antecipar produtos</label></div></div>
      <div class="form-field full"><label for="dineNote">Observações (opcional)</label><textarea id="dineNote" name="dineNote" placeholder="Ex.: vamos chegar perto do horário escolhido...">${escapeHTML(state.form.dineNote || '')}</textarea></div>
      <div class="inline-alert info">A solicitação de mesa e o pedido antecipado dependem da confirmação da equipe.</div>`;
  }
  content.innerHTML = `
    <div class="flow-step-label">ETAPA 2 DE 3 · DETALHES</div><h3 class="flow-title">Conte como devemos atender.</h3><p class="flow-description">Preencha os dados necessários. O horário é uma preferência e será confirmado pela equipe.</p>
    <form id="detailsForm" novalidate><div class="form-grid">${common}${specific}</div></form>`;
  attachConditionalFields();
  const region = $('#region'); if (region) updateFeeHint();
  footer.innerHTML = '<button class="back-step" data-prev-step>← Voltar</button><span class="modal-footer-note">Campos com * são obrigatórios.</span><button class="button button-accent" data-next-step>Revisar solicitação <span>→</span></button>';
}

function attachConditionalFields() {
  $$('input[name="payment"]').forEach(input => input.addEventListener('change', () => {
    $('#changeBlock').hidden = input.value !== 'Dinheiro';
  }));
  $$('input[name="changeNeeded"]').forEach(input => input.addEventListener('change', () => {
    $('#changeForBlock').hidden = input.value !== 'Sim';
  }));
  $('#region')?.addEventListener('change', updateFeeHint);
}

function updateFeeHint() {
  const value = $('#region')?.value;
  const hint = $('#feeHint');
  if (!hint) return;
  if (value === 'santo') hint.textContent = 'Taxa informada para Santo Inácio: R$ 3,00, fixa independentemente da distância dentro da cidade.';
  else if (value === 'oasis') hint.textContent = 'Taxa informada para o Condomínio Oasis: R$ 5,00.';
  else if (value === 'santaines') hint.textContent = 'Santa Inês ainda precisa de confirmação. A taxa estimada não será tratada como valor definitivo.';
  else if (value === 'other') hint.textContent = 'A equipe precisará confirmar se atende essa localidade e informar a taxa.';
  else hint.textContent = 'Selecione a localidade para visualizar a taxa informada ou consultar a equipe.';
}

function todayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function captureForm() {
  const form = $('#detailsForm');
  if (!form) return true;
  const data = new FormData(form);
  for (const [key, value] of data.entries()) state.form[key] = String(value).trim();
  if (state.mode === 'dinein') state.form.wantsTable = $('#wantsTable') ? $('#wantsTable').checked : true;
  return validateForm();
}

function validateForm() {
  const required = ['customerName', 'desiredDate', 'desiredTime'];
  if (state.mode === 'delivery') required.push('region', 'street', 'number', 'neighborhood', 'payment');
  if (state.mode === 'dinein') required.push('peopleCount');
  const missing = required.find(key => !state.form[key]);
  if (missing) { showToast('Preencha os campos obrigatórios para continuar.'); $(`[name="${missing}"]`)?.focus(); return false; }
  if (!Number.isInteger(Number(state.form.peopleCount)) && state.mode === 'dinein') { showToast('Informe uma quantidade válida de pessoas.'); return false; }
  if (state.mode === 'dinein' && Number(state.form.peopleCount) < 1) { showToast('A quantidade de pessoas deve ser maior que zero.'); return false; }
  const date = new Date(`${state.form.desiredDate}T12:00:00`);
  if (date.getDay() === 0) { showToast('Domingo está fechado. Escolha outro dia.'); $('#desiredDate')?.focus(); return false; }
  if (state.cart.some(item => item.saturdayOnly) && date.getDay() !== 6) { showToast('A feijoada do cardápio é exclusiva de sábado. Escolha um sábado para continuar.'); $('#desiredDate')?.focus(); return false; }
  if (date < new Date(`${todayISO()}T00:00:00`)) { showToast('Escolha uma data de hoje em diante.'); $('#desiredDate')?.focus(); return false; }
  if (state.form.desiredTime < CONFIG.deliveryStart || state.form.desiredTime > CONFIG.serviceEnd) { showToast('Escolha um horário entre 11h e 14h.'); $('#desiredTime')?.focus(); return false; }
  if (state.mode === 'delivery' && state.form.payment === 'Dinheiro' && state.form.changeNeeded === 'Sim' && !state.form.changeFor) { showToast('Informe para qual valor precisa de troco.'); $('#changeFor')?.focus(); return false; }
  if (state.mode === 'delivery' && state.form.payment === 'Dinheiro' && !state.form.changeNeeded) { showToast('Informe se precisa de troco.'); $('input[name="changeNeeded"]')?.focus(); return false; }
  return true;
}

function deliveryFee() {
  if (state.form.region === 'santo') return CONFIG.fees.santoInacio;
  if (state.form.region === 'oasis') return CONFIG.fees.oasis;
  return null;
}
function regionLabel() {
  return ({ santo: 'Santo Inácio', oasis: 'Condomínio Oasis', santaines: 'Santa Inês (consultar)', other: 'Outra localidade (consultar)' })[state.form.region] || '';
}
function formattedDate(dateString) {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
}
function renderReviewStep(content, footer) {
  const itemsHtml = state.cart.length ? state.cart.map(item => `<div class="review-row"><span>${item.qty} × ${escapeHTML(item.name)}</span><b>${money(item.price * item.qty)}</b></div>`).join('') : '<p class="form-help">Nenhum produto antecipado selecionado.</p>';
  const subtotal = cartSubtotal();
  const fee = state.mode === 'delivery' ? deliveryFee() : 0;
  const feeLabel = state.mode === 'delivery' ? (fee === null ? 'A confirmar' : money(fee)) : 'Sem taxa de delivery';
  const totalLabel = state.mode === 'delivery' && fee === null ? 'A confirmar' : money(subtotal + (fee || 0));
  const extra = state.mode === 'delivery' ? `
    <div class="review-row"><span>Localidade</span><b>${escapeHTML(regionLabel())}</b></div>
    <div class="review-row"><span>Endereço</span><b>${escapeHTML(`${state.form.street}, ${state.form.number}`)}</b></div>
    <div class="review-row"><span>Bairro / condomínio</span><b>${escapeHTML(state.form.neighborhood)}</b></div>
    ${state.form.complement ? `<div class="review-row"><span>Complemento</span><b>${escapeHTML(state.form.complement)}</b></div>` : ''}
    ${state.form.reference ? `<div class="review-row"><span>Referência</span><b>${escapeHTML(state.form.reference)}</b></div>` : ''}
    <div class="review-row"><span>Taxa de entrega</span><b>${feeLabel}</b></div>
    <div class="review-row"><span>Pagamento</span><b>${escapeHTML(state.form.payment)}</b></div>
    ${state.form.payment === 'Dinheiro' ? `<div class="review-row"><span>Troco</span><b>${state.form.changeNeeded === 'Sim' ? `Para ${escapeHTML(state.form.changeFor)}` : 'Não precisa'}</b></div>` : ''}` : state.mode === 'pickup' ? '<div class="review-row"><span>Retirada</span><b>Na Zero Grau</b></div><div class="review-row"><span>Pagamento</span><b>A combinar com a equipe</b></div>' : `
    <div class="review-row"><span>Pessoas</span><b>${escapeHTML(state.form.peopleCount || 'Não informado')}</b></div>
    <div class="review-row"><span>Solicitação de mesa</span><b>${escapeHTML(state.form.wantsTableDetail || (state.form.wantsTable === false ? 'Não' : 'Sim'))}</b></div>`;
  content.innerHTML = `
    <div class="flow-step-label">ETAPA 3 DE 3 · REVISÃO</div><h3 class="flow-title">Confira antes de enviar.</h3><p class="flow-description">Veja se as informações estão corretas. A equipe ainda precisará confirmar disponibilidade, horário e valor final.</p>
    <div class="review-card"><h4>Cliente e atendimento</h4><div class="review-row"><span>Nome</span><b>${escapeHTML(state.form.customerName)}</b></div><div class="review-row"><span>Modalidade</span><b>${modeLabels[state.mode]}</b></div><div class="review-row"><span>Data desejada</span><b>${formattedDate(state.form.desiredDate)}</b></div><div class="review-row"><span>Horário desejado</span><b>${escapeHTML(state.form.desiredTime)}</b></div>${extra}</div>
    <div class="review-card"><h4>Produtos</h4>${itemsHtml}<div class="review-total"><span>Subtotal demonstrativo</span><b>${money(subtotal)}</b></div>${state.mode === 'delivery' ? `<div class="review-row"><span>Taxa</span><b>${feeLabel}</b></div>` : ''}<div class="review-total"><span>Total estimado</span><b>${totalLabel}</b></div></div>
    ${state.mode === 'dinein' && state.form.dineNote ? `<div class="review-row"><span>Observações</span><b>${escapeHTML(state.form.dineNote)}</b></div>` : ''}
    ${state.mode === 'pickup' && state.form.pickupNote ? `<div class="review-row"><span>Observações</span><b>${escapeHTML(state.form.pickupNote)}</b></div>` : ''}
    <div class="inline-alert">Esta é uma solicitação, não uma confirmação. A equipe responderá pelo WhatsApp após verificar os detalhes.</div>`;
  footer.innerHTML = '<button class="back-step" data-prev-step>← Voltar e editar</button><span class="modal-footer-note">Demonstração: nada será enviado.</span><button class="button button-accent" id="showMessage">Preparar mensagem <span>↗</span></button>';
}

function buildMessage() {
  const f = state.form;
  const lines = [`🧪 TESTE DO PROTÓTIPO — NÃO É UM PEDIDO REAL. NÃO PREPARAR.`, ``, `SOLICITAÇÃO DE TESTE — ZERO GRAU`, ``, `CLIENTE`, `Nome: ${f.customerName}`, ``, `MODALIDADE`, modeLabels[state.mode], ``, `DATA E HORÁRIO`, `Data desejada: ${formattedDate(f.desiredDate)}`, `Horário desejado: ${f.desiredTime}`];
  if (state.mode === 'delivery') {
    lines.push('', 'ENTREGA', `Localidade: ${regionLabel()}`, `Endereço: ${f.street}, ${f.number}`, `Bairro / condomínio: ${f.neighborhood}`);
    if (f.complement) lines.push(`Complemento: ${f.complement}`);
    if (f.reference) lines.push(`Ponto de referência: ${f.reference}`);
    const fee = deliveryFee();
    lines.push(`Taxa de entrega: ${fee === null ? 'A confirmar pela equipe' : money(fee)}`, '', 'PAGAMENTO', `Forma: ${f.payment}`);
    if (f.payment === 'Dinheiro') lines.push(`Precisa de troco: ${f.changeNeeded || 'Não informado'}`, ...(f.changeNeeded === 'Sim' ? [`Troco para: ${f.changeFor}`] : []));
    if (f.payment === 'PIX') lines.push('Aguardar envio da chave PIX pela equipe após confirmação.');
    if (f.payment === 'Cartão na entrega') lines.push('Levar maquininha para pagamento no endereço.');
  } else if (state.mode === 'pickup') {
    lines.push('', 'RETIRADA', 'O cliente buscará o pedido na Zero Grau.', 'Pagamento: a combinar com a equipe.');
    if (f.pickupNote) lines.push(`Observações: ${f.pickupNote}`);
  } else {
    lines.push('', 'RESTAURANTE', `Quantidade de pessoas: ${f.peopleCount || 'Não informado'}`, `Solicitar mesa: ${f.wantsTableDetail || (f.wantsTable === false ? 'Não' : 'Sim')}`);
    if (f.dineNote) lines.push(`Observações: ${f.dineNote}`);
  }
  lines.push('', 'PRODUTOS');
  if (state.cart.length) state.cart.forEach(item => lines.push(`${item.qty} × ${item.name} — ${money(item.price * item.qty)} (${item.menuSupplied ? 'valor conforme arte enviada; validar antes de publicar' : 'valor demonstrativo'})`));
  else lines.push('Sem produtos antecipados selecionados.');
  lines.push(`Subtotal para teste: ${money(cartSubtotal())}`);
  if (state.mode === 'delivery') {
    const fee = deliveryFee();
    lines.push(`Total de teste: ${fee === null ? 'A confirmar' : money(cartSubtotal() + fee)}`);
  }
  lines.push('', 'ATENÇÃO: ESTA É SOMENTE UMA MENSAGEM DE TESTE DO PROTÓTIPO. NÃO PREPARAR NEM REGISTRAR COMO PEDIDO REAL.', 'Este conteúdo serve apenas para testar o preenchimento da mensagem e a abertura do WhatsApp.');
  return lines.join('\n');
}

function showMessageModal() {
  state.message = buildMessage();
  $('#messagePreview').textContent = state.message;
  const whatsappLink = $('#openWhatsAppTest');
  if (CONFIG.whatsappNumber) {
    whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(state.message)}`;
    whatsappLink.hidden = false;
    $('#copyFeedback').textContent = 'Número configurado para teste: +55 44 9711-2514. O WhatsApp abrirá a conversa com a mensagem preenchida; o envio depende de você tocar em Enviar.';
  } else {
    whatsappLink.hidden = true;
    whatsappLink.removeAttribute('href');
    $('#copyFeedback').textContent = 'Número de WhatsApp não configurado. Você ainda pode copiar a mensagem de teste.';
  }
  $('#messageModal').hidden = false;
  closeOrder();
  document.body.classList.add('modal-open');
}

async function copyMessage() {
  try {
    await navigator.clipboard.writeText(state.message);
    $('#copyFeedback').textContent = 'Mensagem copiada. No protótipo, cole-a em uma conversa de teste.';
    showToast('Mensagem copiada.');
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = state.message;
    textarea.style.position = 'fixed'; textarea.style.opacity = '0';
    document.body.appendChild(textarea); textarea.select();
    const success = document.execCommand('copy');
    textarea.remove();
    $('#copyFeedback').textContent = success ? 'Mensagem copiada.' : 'Não foi possível copiar automaticamente. Selecione e copie o texto.';
  }
}

function openPolicy(type) {
  const content = {
    privacy: { title: 'Privacidade', body: `<div class="policy-placeholder"><b>Texto demonstrativo — precisa de revisão antes de qualquer publicação.</b></div><h3>Quais informações podem ser solicitadas?</h3><p>Nome, dados de endereço e detalhes necessários para organizar uma solicitação. No projeto final, a empresa deverá informar com precisão quais dados recebe e para quais finalidades.</p><h3>Como os dados são encaminhados?</h3><p>Na experiência planejada, o cliente revisa a mensagem e decide enviá-la pelo WhatsApp. A empresa passa a ter acesso às informações que receber nessa conversa.</p><h3>Responsável e direitos</h3><p>Identificação do controlador, canais de contato, prazos e procedimentos para exercício dos direitos previstos na LGPD deverão ser preenchidos e validados pela empresa antes da publicação.</p>` },
    terms: { title: 'Condições de atendimento', body: `<div class="policy-placeholder"><b>Texto demonstrativo — condições comerciais pendentes de aprovação.</b></div><h3>Solicitações e confirmação</h3><p>O envio de uma mensagem representa uma solicitação. A equipe deverá verificar disponibilidade dos produtos, horário, endereço, taxa e valor final e responder ao cliente.</p><h3>Horários</h3><p>Atendimento de segunda a sábado. Entregas a partir das 11h, com encerramento às 14h. Domingo fechado. Pedidos antecipados podem ser solicitados, sujeitos à confirmação.</p><h3>Taxas conhecidas</h3><p>Santo Inácio: R$ 3,00, taxa fixa na cidade. Condomínio Oasis: R$ 5,00. Santa Inês e outras localidades: consultar a equipe.</p>` },
    cancellation: { title: 'Cancelamentos e reembolsos', body: `<div class="policy-placeholder"><b>Conteúdo preliminar — não é uma política jurídica definitiva.</b></div><h3>Como solicitar ajuda</h3><p>O cliente deverá entrar em contato com a equipe da Zero Grau e informar os dados necessários para localizar a solicitação ou o pedido.</p><h3>Situações que devem ser tratadas</h3><p>Pedido não confirmado, indisponibilidade de produto, item faltante, produto incorreto, problema de qualidade, cobrança indevida, não entrega, cancelamento e eventual reembolso.</p><h3>Direitos do consumidor</h3><p>As situações devem ser avaliadas individualmente, respeitando a legislação aplicável. A empresa não deve utilizar uma cláusula genérica para afastar direitos garantidos por lei. O texto definitivo precisa de revisão jurídica.</p>` }
  }[type];
  if (!content) return;
  $('#policyTitle').innerHTML = `${content.title} <em>· Zero Grau</em>`;
  $('#policyContent').innerHTML = content.body;
  $('#policyModal').hidden = false;
  document.body.classList.add('modal-open');
}
function closePolicy() { $('#policyModal').hidden = true; document.body.classList.remove('modal-open'); }
function closeMessage() { $('#messageModal').hidden = true; document.body.classList.remove('modal-open'); }

// Eventos globais com delegação.
document.addEventListener('click', event => {
  const add = event.target.closest('[data-add]');
  if (add) { addProduct(add.dataset.add); return; }
  const qty = event.target.closest('[data-qty]');
  if (qty) { changeQuantity(qty.dataset.qty, Number(qty.dataset.delta)); return; }
  const remove = event.target.closest('[data-remove]');
  if (remove) { state.cart = state.cart.filter(item => item.id !== remove.dataset.remove); updateCartUI(); return; }
  const category = event.target.closest('[data-category]');
  if (category) {
    state.category = category.dataset.category;
    $$('.category-chip').forEach(chip => chip.classList.toggle('active', chip.dataset.category === state.category));
    renderProducts();
    if (!category.classList.contains('category-chip')) $('#productGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const mode = event.target.closest('[data-mode]');
  if (mode) { openOrder(mode.dataset.mode); return; }
  const chosenMode = event.target.closest('[data-choose-mode]');
  if (chosenMode) { state.mode = chosenMode.dataset.chooseMode; state.step = 0; state.form = {}; renderOrderStep(); return; }
  if (event.target.closest('[data-open-order]')) { openOrder(); return; }
  if (event.target.closest('[data-close-modal]')) { closeOrder(); return; }
  if (event.target.closest('[data-close-message]')) { closeMessage(); return; }
  if (event.target.closest('[data-close-policy]')) { closePolicy(); return; }
  if (event.target.closest('[data-policy]')) { openPolicy(event.target.closest('[data-policy]').dataset.policy); return; }
  if (event.target.closest('#openCart')) { openCart(); return; }
  if (event.target.closest('#closeCart')) { closeCart(); return; }
  if (event.target === $('#cartBackdrop')) { closeCart(); return; }
  if (event.target === $('#orderModal')) { closeOrder(); return; }
  if (event.target === $('#messageModal')) { closeMessage(); return; }
  if (event.target === $('#policyModal')) { closePolicy(); return; }
  if (event.target.closest('[data-back-mode]')) { state.mode = ''; state.step = 0; renderOrderStep(); return; }
  if (event.target.closest('[data-prev-step]')) { state.step = Math.max(0, state.step - 1); renderOrderStep(); return; }
  if (event.target.closest('[data-next-step]')) {
    if (state.step === 0 && state.mode === 'dinein' && $('#wantsTable')) state.form.wantsTable = $('#wantsTable').checked;
    if (state.step === 1 && !captureForm()) return;
    state.step = Math.min(2, state.step + 1); renderOrderStep(); return;
  }
  if (event.target.closest('#showMessage')) { showMessageModal(); return; }
  if (event.target.closest('#copyMessage')) { copyMessage(); return; }
  if (event.target.closest('#continueOrder')) {
    closeCart(); openOrder();
    if (state.mode) state.step = 0;
    renderOrderStep(); return;
  }
});

$('#menuSearch').addEventListener('input', event => { state.query = event.target.value.trim(); renderProducts(); });
$('#mobileMenuToggle').addEventListener('click', () => {
  const nav = $('#mainNav');
  const isOpen = nav.classList.toggle('open');
  $('#mobileMenuToggle').setAttribute('aria-expanded', String(isOpen));
  $('#mobileMenuToggle').setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});
$$('#mainNav a').forEach(link => link.addEventListener('click', () => {
  $('#mainNav').classList.remove('open'); $('#mobileMenuToggle').setAttribute('aria-expanded', 'false');
}));
$('#year').textContent = new Date().getFullYear();
initWelcomeIntro();
renderProducts();
updateCartUI();

// Fechar janelas com Escape e devolver foco de forma simples.
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!$('#messageModal').hidden) closeMessage();
  else if (!$('#policyModal').hidden) closePolicy();
  else if (!$('#cartBackdrop').hidden) closeCart();
  else if (!$('#orderModal').hidden) closeOrder();
});
