const products = [
  {
    id: 1,
    name: 'Citrus Knit Set',
    category: 'both men and Women',
    price: 74,
    description: 'Soft texture with an effortless street-ready finish.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Urban Tailored Blazer',
    category: 'Men',
    price: 92,
    description: 'Structured layers with a clean and confident silhouette.',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Silk Statement Scarf',
    category: 'Accessories',
    price: 38,
    description: 'A luxe accent to elevate everyday outfits.',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Sculpted Denim Jacket',
    category: 'Women',
    price: 68,
    description: 'Relaxed fit with polished detailing and comfort.',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: 'Minimalist Overshirt',
    category: 'Men',
    price: 58,
    description: 'Layer-friendly and made for versatile everyday styling.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Pearl Drop Earrings',
    category: 'Accessories',
    price: 29,
    description: 'A subtle shine that completes any look.',
    image:
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80'
  }
];

const productGrid = document.getElementById('product-grid');
const filters = document.querySelectorAll('.filter-btn');
const cartCount = document.getElementById('cart-count');

let selectedCategory = 'All';
let cartItems = 0;

function renderProducts() {
  const visibleProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-info">
            <div class="product-top">
              <div>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
              </div>
              <span class="price-tag">$${product.price}</span>
            </div>
            <button class="add-btn" type="button" data-id="${product.id}">Add to bag</button>
          </div>
        </article>
      `
    )
    .join('');
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    selectedCategory = button.dataset.category;
    renderProducts();
  });
});

productGrid.addEventListener('click', (event) => {
  const addButton = event.target.closest('.add-btn');
  if (!addButton) return;

  cartItems += 1;
  cartCount.textContent = cartItems;
  addButton.textContent = 'Added ✓';
  addButton.disabled = true;
});

renderProducts();
