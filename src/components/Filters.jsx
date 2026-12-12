function Filters({ filters, setFilters }) {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Категория</label>
        <select 
          name="category" 
          value={filters.category} 
          onChange={handleChange}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="">Все категории</option>
          <option value="Смартфоны">Смартфоны</option>
          <option value="Ноутбуки">Ноутбуки</option>
          <option value="Планшеты">Планшеты</option>
          <option value="Аудио">Аудио</option>
        </select>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Цена ($)</label>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="number" 
            name="minPrice" 
            placeholder="От" 
            value={filters.minPrice} 
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <input 
            type="number" 
            name="maxPrice" 
            placeholder="До" 
            value={filters.maxPrice} 
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
        {Number(filters.minPrice) > 0 && Number(filters.maxPrice) > 0 && Number(filters.minPrice) > Number(filters.maxPrice) && (
          <span style={{ color: 'red', fontSize: '12px' }}>Минимум не может быть больше максимума</span>
        )}
      </div>

      <div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            name="inStock" 
            checked={filters.inStock} 
            onChange={handleChange}
          />
          Только в наличии
        </label>
      </div>
    </div>
  );
}

export default Filters;