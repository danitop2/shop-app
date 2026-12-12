const API_BASE = 'https://dummyjson.com';

export async function fetchProducts({ search = '', signal } = {}) {
  // Если есть поиск, используем эндпоинт поиска, иначе загружаем все
  const url = search.trim() 
    ? `${API_BASE}/products/search?q=${search}`
    : `${API_BASE}/products?limit=20`;

  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Ошибка загрузки товаров');
  const data = await response.json();
  return data.products; // Возвращаем массив товаров
}

export async function fetchProductById(id, { signal } = {}) {
  const response = await fetch(`${API_BASE}/products/${id}`, { signal });
  if (!response.ok) throw new Error('Товар не найден');
  return response.json();
}