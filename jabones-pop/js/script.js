// MENÚ MÓVIL
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    if (mobileMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// CARRITO DE COMPRAS
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.btn-add-cart');

function getCart() {
    return JSON.parse(localStorage.getItem('pop_cart') || '[]');
}
function saveCart(cart) {
    localStorage.setItem('pop_cart', JSON.stringify(cart));
}
function updateCartCount() {
    const cart = getCart();
    if (cartCountElement) cartCountElement.textContent = cart.length;
}
updateCartCount();

if (addToCartButtons) {
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productCard = button.closest('.product-card');
            if (!productCard) return;
            const name = productCard.querySelector('h3')?.textContent || 'Jabón POP';
            const price = productCard.querySelector('.price')?.textContent || '0';
            const icon = productCard.querySelector('.product-image')?.textContent || '🧼';
            let cart = getCart();
            cart.push({ name, price, icon });
            saveCart(cart);
            updateCartCount();
            button.textContent = '✓ Agregado';
            button.style.background = '#4CAF50';
            setTimeout(() => {
                button.textContent = 'Añadir al Carrito';
                button.style.background = '';
            }, 2000);
        });
    });
}

function renderCart(containerId) {
    const cart = getCart();
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    if (cart.length === 0) {
        container.innerHTML = '<p>Tu carrito está vacío.</p>';
        return;
    }
    cart.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `<div style="display:flex;align-items:center;gap:15px;margin-bottom:10px;">
            <span style='font-size:32px;'>${item.icon}</span>
            <span style='font-weight:600;'>${item.name}</span>
            <span style='color:#FF6B9D;'>${item.price}</span>
            <button data-idx="${idx}" class="remove-cart" style="background:#FF6B9D;color:#fff;border:none;padding:6px 12px;border-radius:8px;cursor:pointer;">Quitar</button>
        </div>`;
        container.appendChild(div);
    });
    // Botón confirmar compra
    const confirmBtn = document.createElement('button');
    confirmBtn.textContent = 'Confirmar Compra';
    confirmBtn.className = 'btn-primary';
    confirmBtn.style = 'margin-top:20px;display:block;width:100%';
    confirmBtn.onclick = function() {
        alert('¡Compra confirmada! Pronto nos contactaremos contigo.');
        saveCart([]);
        renderCart(containerId);
        updateCartCount();
    };
    container.appendChild(confirmBtn);
    // Botones eliminar
    container.querySelectorAll('.remove-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const idx = parseInt(this.dataset.idx);
            let cart = getCart();
            cart.splice(idx, 1);
            saveCart(cart);
            renderCart(containerId);
            updateCartCount();
        });
    });
}
if (window.location.pathname.includes('tienda.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        renderCart('cartContainer');
    });
}

// WISHLIST (Corazones)
const wishlistButtons = document.querySelectorAll('.wishlist');

wishlistButtons.forEach(heart => {
    heart.addEventListener('click', () => {
        if (heart.style.color === 'rgb(255, 107, 157)') {
            heart.style.color = '';
        } else {
            heart.style.color = '#FF6B9D';
        }
    });
});

// SCROLL SUAVE
// Evitar error con href="#"
// MODAL SOBRE NOSOTRAS
document.addEventListener('DOMContentLoaded', function() {
    var btnSobreNosotras = document.getElementById('btnSobreNosotras');
    var modalSobreNosotras = document.getElementById('modalSobreNosotras');
    var closeSobreNosotras = document.getElementById('closeSobreNosotras');
    if (btnSobreNosotras && modalSobreNosotras && closeSobreNosotras) {
        btnSobreNosotras.addEventListener('click', function(e) {
            e.preventDefault();
            modalSobreNosotras.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
        closeSobreNosotras.addEventListener('click', function() {
            modalSobreNosotras.style.display = 'none';
            document.body.style.overflow = '';
        });
        window.addEventListener('click', function(event) {
            if (event.target === modalSobreNosotras) {
                modalSobreNosotras.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Solo scroll si el href es un id válido
        const href = this.getAttribute('href');
        if (href === '#' || href === '') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            mobileMenu.classList.remove('active');
        }
    });
});

// FORMULARIO DE CONTACTO
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulación de envío
        const button = contactForm.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = 'Enviando...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = '✓ Mensaje Enviado';
            button.style.background = '#4CAF50';
            
            setTimeout(() => {
                contactForm.reset();
                button.textContent = originalText;
                button.style.background = '';
                button.disabled = false;
            }, 3000);
        }, 2000);
    });
}

// BÚSQUEDA DE PRODUCTOS
const searchIcon = document.querySelector('.fa-search');
let searchBar = null;

searchIcon.addEventListener('click', () => {
    if (!searchBar) {
        searchBar = document.createElement('input');
        searchBar.type = 'text';
        searchBar.placeholder = 'Buscar jabones...';
        searchBar.style.cssText = `
            padding: 10px 20px;
            border: 2px solid #FF6B9D;
            border-radius: 25px;
            outline: none;
            width: 300px;
            margin-left: 10px;
        `;
        searchIcon.parentElement.insertBefore(searchBar, searchIcon.nextSibling);
        searchBar.focus();
    } else {
        searchBar.remove();
        searchBar = null;
    }
});

// FILTRO DE PRODUCTOS
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover clase active de todos
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Agregar active al clickeado
        button.classList.add('active');
        
        const filterPrice = button.dataset.price;
        
        productCards.forEach(card => {
            const priceText = card.querySelector('.price').textContent;
            const price = parseInt(priceText.match(/\d+/)[0]);
            
            if (filterPrice === 'all') {
                card.style.display = 'block';
            } else if (filterPrice === '25' && price <= 25) {
                card.style.display = 'block';
            } else if (filterPrice === '30' && price <= 30) {
                card.style.display = 'block';
            } else if (filterPrice === '35' && price > 30) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Mostrar el carrito automáticamente en tienda.html
if (window.location.pathname.includes('tienda.html')) {
    document.addEventListener('DOMContentLoaded', function() {
        renderCart('cartContainer');
    });
}

// MODAL DEL CARRITO
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.getElementById('cartModal');
const cartModalContainer = document.getElementById('cartModalContainer');
const closeCartModal = document.getElementById('closeCartModal');

function renderCartModal() {
    if (!cartModalContainer) return;
    const cart = getCart();
    cartModalContainer.innerHTML = '';
    if (cart.length === 0) {
        cartModalContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
        return;
    }
    cart.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `<div style=\"display:flex;align-items:center;gap:15px;margin-bottom:10px;\">
            <span style='font-size:32px;'>${item.icon}</span>
            <span style='font-weight:600;'>${item.name}</span>
            <span style='color:#FF6B9D;'>${item.price}</span>
            <button data-idx=\"${idx}\" class=\"remove-cart\" style=\"background:#FF6B9D;color:#fff;border:none;padding:6px 12px;border-radius:8px;cursor:pointer;\">Quitar</button>
        </div>`;
        cartModalContainer.appendChild(div);
    });
    // Botón confirmar compra
    const confirmBtn = document.createElement('button');
    confirmBtn.textContent = 'Confirmar Compra';
    confirmBtn.className = 'btn-primary';
    confirmBtn.style = 'margin-top:20px;display:block;width:100%';
    confirmBtn.onclick = function() {
        localStorage.setItem('carrito', JSON.stringify(getCart()));
        window.location.href = 'finalizar-compra.html';
    };
    cartModalContainer.appendChild(confirmBtn);
    // Botones eliminar
    cartModalContainer.querySelectorAll('.remove-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const idx = parseInt(this.dataset.idx);
            let cart = getCart();
            cart.splice(idx, 1);
            saveCart(cart);
            renderCartModal();
            updateCartCount();
        });
    });
}
if (cartIcon && cartModal && cartModalContainer) {
    cartIcon.addEventListener('click', function() {
        renderCartModal();
        cartModal.style.display = 'flex';
    });
}
if (closeCartModal && cartModal) {
    closeCartModal.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });
}

// MODAL REGISTRO
const btnRegistro = document.querySelector('.btn-registro-menu');
const modalRegistro = document.getElementById('modalRegistro');
const closeRegistro = document.getElementById('closeRegistro');
const formRegistro = document.getElementById('formRegistro');
const mensajeRegistro = document.getElementById('mensajeRegistro');

if (btnRegistro) {
  btnRegistro.addEventListener('click', () => {
    modalRegistro.style.display = 'block';
  });
}
if (closeRegistro) {
  closeRegistro.addEventListener('click', () => {
    modalRegistro.style.display = 'none';
    mensajeRegistro.textContent = '';
  });
}
window.addEventListener('click', (e) => {
  if (e.target === modalRegistro) {
    modalRegistro.style.display = 'none';
    mensajeRegistro.textContent = '';
  }
});
if (formRegistro) {
  formRegistro.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombreRegistro').value.trim();
    const correo = document.getElementById('correoRegistro').value.trim();
    const password = document.getElementById('passwordRegistro').value;
    const confirmar = document.getElementById('confirmarPassword').value;
    if (!nombre || !correo || !password || !confirmar) {
      mensajeRegistro.textContent = 'Por favor, completa todos los campos.';
      mensajeRegistro.style.color = 'red';
      return;
    }
    if (password !== confirmar) {
      mensajeRegistro.textContent = 'Las contraseñas no coinciden.';
      mensajeRegistro.style.color = 'red';
      return;
    }
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    if (usuarios.some(u => u.correo === correo)) {
      mensajeRegistro.textContent = 'Este correo ya está registrado.';
      mensajeRegistro.style.color = 'red';
      return;
    }
    usuarios.push({ nombre, correo, password });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    mensajeRegistro.textContent = '¡Registro exitoso! Ahora puedes iniciar sesión.';
    mensajeRegistro.style.color = 'green';
    setTimeout(() => {
      modalRegistro.style.display = 'none';
      mensajeRegistro.textContent = '';
      formRegistro.reset();
    }, 2000);
  });
}

// MODAL CARRITO: Confirmar Compra redirige al checkout
const btnConfirmar = document.querySelector('.btn-confirmar');
if (btnConfirmar) {
  btnConfirmar.addEventListener('click', () => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    window.location.href = 'finalizar-compra.html';
  });
}
