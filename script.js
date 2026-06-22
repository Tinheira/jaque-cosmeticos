/* ==============================
   PRODUTOS
   ============================== */
const PRODUCTS = [
    {
        id: 1, brand: 'natura', label: 'Natura',
        name: 'Chronos Creme Noturno',
        desc: 'Creme anti-idade de ação noturna com retinol e vitamina C.',
        price: 89.90, old: 119.90, rating: 4.8, reviews: 328,
        img: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 2, brand: 'natura', label: 'Natura',
        name: 'Ekos Maracujá Hidratante',
        desc: 'Hidratante corporal com manteiga de maracujá da Amazônia.',
        price: 55.00, old: 72.00, rating: 4.9, reviews: 512,
        img: 'https://images.unsplash.com/photo-1583241475880-083f84372725?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 3, brand: 'natura', label: 'Natura',
        name: 'Una Primer Matte FPS30',
        desc: 'Primer matificador com proteção solar pra pele perfeita o dia todo.',
        price: 79.90, old: 99.90, rating: 4.7, reviews: 198,
        img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 4, brand: 'eudora', label: 'Eudora',
        name: 'Glamour Feminino EDP',
        desc: 'Perfume floral e frutal com notas de jasmim e baunilha suave.',
        price: 129.90, old: 169.90, rating: 4.9, reviews: 743,
        img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 5, brand: 'eudora', label: 'Eudora',
        name: 'Siagê Shampoo Nutritivo',
        desc: 'Shampoo nutritivo para cabelos ressecados e quebradiços.',
        price: 49.90, old: 64.90, rating: 4.6, reviews: 215,
        img: 'https://images.unsplash.com/photo-1526758097130-bab247274312?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 6, brand: 'eudora', label: 'Eudora',
        name: 'Epic Batom Velvet',
        desc: 'Batom líquido de longa duração com efeito matte veludo intenso.',
        price: 39.90, old: 54.90, rating: 4.8, reviews: 402,
        img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 7, brand: 'boticario', label: 'O Boticário',
        name: 'Egeo Carisma EDP',
        desc: 'Fragrância masculina vibrante com notas amadeiradas e frescas.',
        price: 119.90, old: 154.90, rating: 4.9, reviews: 1024,
        img: 'https://images.unsplash.com/photo-1556228578-0d85751bab32?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 8, brand: 'boticario', label: 'O Boticário',
        name: 'Nativa SPA Macadâmia',
        desc: 'Creme corporal ultra hidratante com óleo de macadâmia puro.',
        price: 69.90, old: 89.90, rating: 4.8, reviews: 617,
        img: 'https://images.unsplash.com/photo-1552693093-f72bdc710a41?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 9, brand: 'boticario', label: 'O Boticário',
        name: 'Make B. Base Líquida',
        desc: 'Base de cobertura média a alta com FPS 30 e 24h de duração.',
        price: 89.90, old: 114.90, rating: 4.7, reviews: 334,
        img: 'https://images.unsplash.com/photo-1574781330855-d3c0b3ad3571?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 10, brand: 'loccitane', label: "L'Occitane",
        name: 'Shea Butter Hand Cream',
        desc: 'O creme de mãos mais amado do mundo com 20% de manteiga de karité.',
        price: 149.90, old: 189.90, rating: 5.0, reviews: 2341,
        img: 'https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 11, brand: 'loccitane', label: "L'Occitane",
        name: 'Verbena Gel de Banho',
        desc: 'Gel de banho refrescante com extrato de verbena provençal.',
        price: 99.90, old: 124.90, rating: 4.8, reviews: 567,
        img: 'https://images.unsplash.com/photo-1512496522601-8d359462ac49?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 12, brand: 'loccitane', label: "L'Occitane",
        name: 'Rose et Reines Creme',
        desc: 'Creme facial luxuoso com extrato de rosa de maio e ácido hialurônico.',
        price: 199.90, old: 249.90, rating: 4.9, reviews: 412,
        img: 'https://images.unsplash.com/photo-1631529466010-3a2af67c2a51?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 13, brand: 'berenice', label: 'Quem Disse, Berenice?',
        name: 'Batom Matte QDB',
        desc: 'Batom líquido matte de longa duração com cores vibrantes e intensas.',
        price: 34.90, old: 44.90, rating: 4.8, reviews: 876,
        img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 14, brand: 'berenice', label: 'Quem Disse, Berenice?',
        name: 'Base Skin Tint FPS30',
        desc: 'Base leve e natural com proteção solar para um efeito pele de pêssego.',
        price: 59.90, old: 74.90, rating: 4.7, reviews: 543,
        img: 'https://images.unsplash.com/photo-1574781330855-d3c0b3ad3571?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 15, brand: 'berenice', label: 'Quem Disse, Berenice?',
        name: 'Paleta de Sombras Bold',
        desc: 'Paleta com 12 cores entre matte e cintilante para looks arrasadores.',
        price: 79.90, old: 99.90, rating: 4.9, reviews: 1102,
        img: 'https://images.unsplash.com/photo-1512496522601-8d359462ac49?auto=format&fit=crop&w=400&q=80'
    }
];

/* ==============================
   ESTADO
   ============================== */
let cart = JSON.parse(localStorage.getItem('jq-cart') || '[]');
let activeFilter = 'all';
let searchQ = '';

/* ==============================
   INIT
   ============================== */
document.addEventListener('DOMContentLoaded', () => {
    spawnParticles();
    renderProducts();
    syncCart();
    initHeader();
    initFilters();
    initCart();
    initSearch();
    initForm();
    initReveal();
});

/* ==============================
   PARTÍCULAS
   ============================== */
function spawnParticles() {
    const wrap = document.getElementById('particles');
    if (!wrap) return;
    const colors = ['#E91E8C', '#9C27B0', '#FF6B35', '#FF9800', '#ffffff'];
    const n = window.innerWidth < 768 ? 14 : 28;
    for (let i = 0; i < n; i++) {
        const el = document.createElement('div');
        el.className = 'particle';
        const size = Math.random() * 6 + 3;
        el.style.cssText = `
            width:${size}px;height:${size}px;
            background:${colors[i % colors.length]};
            left:${Math.random() * 100}%;
            animation-duration:${Math.random() * 14 + 10}s;
            animation-delay:${Math.random() * -20}s;
            opacity:${Math.random() * .25 + .1};
        `;
        wrap.appendChild(el);
    }
}

/* ==============================
   PRODUTOS
   ============================== */
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const none = document.getElementById('noResults');
    const q = searchQ.toLowerCase();

    const list = PRODUCTS.filter(p =>
        (activeFilter === 'all' || p.brand === activeFilter) &&
        (!q || p.name.toLowerCase().includes(q) || p.label.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
    );

    grid.innerHTML = '';
    none.style.display = list.length ? 'none' : 'block';

    list.forEach((p, i) => {
        const el = document.createElement('article');
        el.className = 'product-card reveal';
        el.style.transitionDelay = `${i * 0.07}s`;
        el.setAttribute('role', 'listitem');

        el.innerHTML = `
            <div class="product-img-wrap">
                <img src="${p.img}" alt="${p.name}" loading="lazy"
                     onerror="this.onerror=null;this.src='https://picsum.photos/seed/${p.id}/400/400'">
                <span class="product-badge b-${p.brand}">${p.label}</span>
                <button class="product-wish" aria-label="Favoritar ${p.name}" onclick="toggleWish(this)">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-brand">${p.label}</div>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 >= .5 ? '½' : ''}</span>
                    <span class="rev-count">${p.rating} (${p.reviews.toLocaleString('pt-BR')})</span>
                </div>
                <div class="product-footer">
                    <div class="price-wrap">
                        <span class="price-old">R$ ${brl(p.old)}</span>
                        <span class="price">R$ ${brl(p.price)}</span>
                    </div>
                    <button class="btn-add" onclick="addToCart(${p.id})" aria-label="Adicionar ${p.name} ao carrinho">
                        <i class="fas fa-shopping-bag"></i> Adicionar
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(el);
    });

    initReveal();
}

function brl(v) {
    return v.toFixed(2).replace('.', ',');
}

/* ==============================
   FILTROS
   ============================== */
function initFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            activeFilter = btn.dataset.filter;
            renderProducts();
        });
    });
}

function filterBrand(brand) {
    activeFilter = brand;
    document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
        document.querySelectorAll('.filter-btn').forEach(b => {
            const match = b.dataset.filter === brand;
            b.classList.toggle('active', match);
            b.setAttribute('aria-selected', match ? 'true' : 'false');
        });
        renderProducts();
    }, 500);
}

/* ==============================
   BUSCA
   ============================== */
function initSearch() {
    const inp = document.getElementById('searchInput');
    if (!inp) return;
    let t;
    inp.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
            searchQ = inp.value.trim();
            renderProducts();
            if (searchQ) document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
        }, 280);
    });
}

/* ==============================
   CARRINHO
   ============================== */
function initCart() {
    document.getElementById('cartBtn')?.addEventListener('click', openCart);
    document.getElementById('closeCart')?.addEventListener('click', closeCart);
    document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
    document.getElementById('continueShopping')?.addEventListener('click', closeCart);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

    document.querySelector('.btn-checkout')?.addEventListener('click', () => {
        if (!cart.length) return;
        showToast('🛒 Redirecionando para o checkout…');
    });
}

function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const ex = cart.find(x => x.id === id);
    if (ex) ex.qty++;
    else cart.push({ ...p, qty: 1 });
    saveCart();
    syncCart();
    showToast(`✓ ${p.name} adicionado!`);
    bumpCount();
    openCart();
}

function updateQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { cart = cart.filter(x => x.id !== id); }
    saveCart();
    syncCart();
}

function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    saveCart();
    syncCart();
}

function saveCart() {
    localStorage.setItem('jq-cart', JSON.stringify(cart));
}

function syncCart() {
    const count = cart.reduce((s, x) => s + x.qty, 0);
    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);

    const badge = document.getElementById('cartCount');
    if (badge) { badge.textContent = count; badge.style.display = count ? 'flex' : 'none'; }

    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `R$ ${brl(total)}`;

    const footer = document.getElementById('cartFooter');
    const items = document.getElementById('cartItems');
    if (!items) return;

    if (!cart.length) {
        items.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <p>Seu carrinho está vazio</p>
                <span>Adicione produtos para começar</span>
            </div>`;
        if (footer) footer.style.display = 'none';
        return;
    }

    if (footer) footer.style.display = 'flex';
    items.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img class="cart-item-img" src="${item.img}" alt="${item.name}"
                 onerror="this.onerror=null;this.src='https://picsum.photos/seed/${item.id}/80/80'">
            <div class="cart-item-info">
                <div class="cart-item-brand">${item.label}</div>
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-row">
                    <div class="qty-ctrl">
                        <button class="qty-btn" onclick="updateQty(${item.id},-1)" aria-label="Diminuir">−</button>
                        <span class="qty-num">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id},1)" aria-label="Aumentar">+</button>
                    </div>
                    <span class="cart-item-price">R$ ${brl(item.price * item.qty)}</span>
                </div>
            </div>
            <button class="cart-item-rm" onclick="removeItem(${item.id})" aria-label="Remover">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function bumpCount() {
    const el = document.getElementById('cartCount');
    if (!el) return;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
}

/* ==============================
   FAVORITOS
   ============================== */
function toggleWish(btn) {
    btn.classList.toggle('active');
    const on = btn.classList.contains('active');
    btn.innerHTML = `<i class="${on ? 'fas' : 'far'} fa-heart"></i>`;
    if (on) showToast('❤️ Adicionado aos favoritos');
}

/* ==============================
   HEADER / SCROLL
   ============================== */
function initHeader() {
    const header = document.getElementById('header');
    const backTop = document.getElementById('backTop');
    const navLinks = document.querySelectorAll('.nav-link');
    const burger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        header?.classList.toggle('scrolled', y > 50);
        backTop?.classList.toggle('visible', y > 400);

        ['inicio', 'marcas', 'produtos', 'contato'].forEach(id => {
            const sec = document.getElementById(id);
            if (!sec) return;
            const top = sec.offsetTop - 120;
            if (y >= top && y < top + sec.offsetHeight) {
                navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
            }
        });
    });

    backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    burger?.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        burger.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', open);
        document.body.style.overflow = open ? 'hidden' : '';
    });

    navLinks.forEach(a => {
        a.addEventListener('click', () => {
            nav?.classList.remove('open');
            burger?.classList.remove('open');
            burger?.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

/* ==============================
   SCROLL REVEAL
   ============================== */
function initReveal() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
}

/* ==============================
   FORMULÁRIO
   ============================== */
function initForm() {
    document.querySelector('.contact-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('fname').value.trim();
        const phone = document.getElementById('fphone').value.trim();
        const msg = document.getElementById('fmsg').value.trim();
        if (!name || !phone) { showToast('⚠️ Preencha nome e WhatsApp'); return; }
        const text = encodeURIComponent(`Olá! Sou ${name}.\n\n${msg || 'Gostaria de informações sobre os produtos.'}`);
        window.open(`https://wa.me/5500000000000?text=${text}`, '_blank');
        e.target.reset();
        showToast('✓ Abrindo WhatsApp…');
    });
}

/* ==============================
   TOAST
   ============================== */
let toastTimer;
function showToast(msg, ms = 3000) {
    const el = document.getElementById('toast');
    if (!el) return;
    clearTimeout(toastTimer);
    el.textContent = msg;
    el.classList.add('show');
    toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}
