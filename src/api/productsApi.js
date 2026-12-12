const MOCK_PRODUCTS = [
  { 
    id: 1, 
    title: "iPhone 14 Pro", 
    price: 999, 
    category: "Смартфоны", 
    inStock: true, 
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23f1f3f5'/%3E%3Crect x='80' y='40' width='140' height='220' rx='25' fill='%23212529'/%3E%3Crect x='90' y='60' width='120' height='180' rx='10' fill='%230b5cab'/%3E%3Ccircle cx='150' cy='250' r='8' fill='%23495057'/%3E%3C/svg%3E", 
    description: "Смартфон Apple с отличной камерой.", 
    brand: "Apple", 
    rating: 4.8 
  },
  { 
    id: 2, 
    title: "MacBook Pro", 
    price: 1999, 
    category: "Ноутбуки", 
    inStock: true, 
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23f1f3f5'/%3E%3Cpath d='M50,200 L250,200 L270,170 L30,170 Z' fill='%23333'/%3E%3Crect x='60' y='70' width='180' height='100' fill='%23212529' rx='8'/%3E%3Crect x='75' y='85' width='150' height='70' fill='%23a0c4ff'/%3E%3C/svg%3E", 
    description: "Ноутбук для профессионалов.", 
    brand: "Apple", 
    rating: 4.9 
  },
  { 
    id: 3, 
    title: "Samsung Galaxy S23", 
    price: 899, 
    category: "Смартфоны", 
    inStock: true, 
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23f1f3f5'/%3E%3Crect x='80' y='40' width='140' height='220' rx='25' fill='%23142b4a'/%3E%3Ccircle cx='150' cy='70' r='15' fill='%23333'/%3E%3Ccircle cx='180' cy='70' r='10' fill='%23333'/%3E%3Crect x='90' y='110' width='120' height='100' fill='%23007bff' rx='5'/%3E%3C/svg%3E", 
    description: "Флагманский смартфон.", 
    brand: "Samsung", 
    rating: 4.7 
  },
  { 
    id: 4, 
    title: "Sony WH-1000XM5", 
    price: 399, 
    category: "Аудио", 
    inStock: false, 
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23f1f3f5'/%3E%3Cpath d='M100,150 Q100,80 150,80 Q200,80 200,150' stroke='%23333' stroke-width='20' fill='none'/%3E%3Crect x='70' y='150' width='45' height='70' rx='15' fill='%23212529'/%3E%3Crect x='185' y='150' width='45' height='70' rx='15' fill='%23212529'/%3E%3C/svg%3E", 
    description: "Беспроводные наушники с шумоподавлением.", 
    brand: "Sony", 
    rating: 4.6 
  },
  { 
    id: 5, 
    title: "iPad Air", 
    price: 599, 
    category: "Планшеты", 
    inStock: true, 
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23f1f3f5'/%3E%3Crect x='50' y='30' width='200' height='240' rx='15' fill='%23333'/%3E%3Crect x='60' y='40' width='180' height='220' rx='10' fill='%23f8f9fa'/%3E%3Ccircle cx='150' cy='25' r='5' fill='%23212529'/%3E%3C/svg%3E", 
    description: "Легкий и мощный планшет.", 
    brand: "Apple", 
    rating: 4.8 
  },
  { 
    id: 6, 
    title: "Dell XPS 13", 
    price: 1299, 
    category: "Ноутбуки", 
    inStock: true, 
    thumbnail: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect width='300' height='300' fill='%23f1f3f5'/%3E%3Crect x='40' y='70' width='220' height='120' fill='%23212529' rx='8'/%3E%3Crect x='55' y='85' width='190' height='90' fill='%23adb5bd'/%3E%3Cpath d='M20,220 L280,220 L250,190 L50,190 Z' fill='%23333'/%3E%3C/svg%3E", 
    description: "Компактный и стильный ноутбук.", 
    brand: "Dell", 
    rating: 4.5 
  },
];

export async function fetchProducts({ search = '', signal } = {}) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const filtered = search.trim() 
        ? MOCK_PRODUCTS.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
        : MOCK_PRODUCTS;
      resolve(filtered);
    }, 500);

    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

export async function fetchProductById(id, { signal } = {}) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const product = MOCK_PRODUCTS.find(p => p.id === Number(id));
      if (product) resolve(product);
      else reject(new Error('Товар не найден'));
    }, 500);

    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}