import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { validateCheckoutForm } from '../utils/validators';

function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    deliveryType: 'courier',
    comment: ''
  });

  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const errors = validateCheckoutForm(formData);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (!isValid) return;

    // Имитация успешного заказа
    alert('Заказ успешно оформлен!');
    clearCart();
    navigate('/');
  };

  if (cart.length === 0 && !isSubmitted) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Корзина пуста</h2>
        <button onClick={() => navigate('/')} style={{ marginTop: '10px', cursor: 'pointer' }}>Вернуться в каталог</button>
      </div>
    );
  }

  // Вспомогательная функция для стилей поля
  const getFieldStyle = (fieldName) => {
    const showError = (touched[fieldName] || isSubmitted) && errors[fieldName];
    return {
      width: '100%',
      padding: '10px',
      marginTop: '5px',
      border: showError ? '2px solid red' : '1px solid #ccc',
      borderRadius: '4px',
      backgroundColor: showError ? '#ffe6e6' : '#fff'
    };
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1>Оформление заказа</h1>
      
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Имя */}
        <div>
          <label htmlFor="fullName">Имя и фамилия *</label>
          <input
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            style={getFieldStyle('fullName')}
            aria-invalid={Boolean((touched.fullName || isSubmitted) && errors.fullName)}
            aria-describedby="error-fullName"
          />
          {(touched.fullName || isSubmitted) && errors.fullName && (
            <span id="error-fullName" role="alert" style={{ color: 'red', fontSize: '12px' }}>{errors.fullName}</span>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            style={getFieldStyle('email')}
            aria-invalid={Boolean((touched.email || isSubmitted) && errors.email)}
            aria-describedby="error-email"
          />
          {(touched.email || isSubmitted) && errors.email && (
            <span id="error-email" role="alert" style={{ color: 'red', fontSize: '12px' }}>{errors.email}</span>
          )}
        </div>

        {/* Телефон */}
        <div>
          <label htmlFor="phone">Телефон *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            style={getFieldStyle('phone')}
            aria-invalid={Boolean((touched.phone || isSubmitted) && errors.phone)}
            aria-describedby="error-phone"
          />
          {(touched.phone || isSubmitted) && errors.phone && (
            <span id="error-phone" role="alert" style={{ color: 'red', fontSize: '12px' }}>{errors.phone}</span>
          )}
        </div>

        {/* Адрес */}
        <div>
          <label htmlFor="address">Адрес доставки *</label>
          <input
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            onBlur={handleBlur}
            style={getFieldStyle('address')}
            aria-invalid={Boolean((touched.address || isSubmitted) && errors.address)}
            aria-describedby="error-address"
          />
          {(touched.address || isSubmitted) && errors.address && (
            <span id="error-address" role="alert" style={{ color: 'red', fontSize: '12px' }}>{errors.address}</span>
          )}
        </div>

        {/* Способ доставки */}
        <div>
          <label htmlFor="deliveryType">Способ доставки</label>
          <select
            id="deliveryType"
            name="deliveryType"
            value={formData.deliveryType}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="courier">Курьером</option>
            <option value="pickup">Самовывоз</option>
          </select>
        </div>

        {/* Комментарий (с мягким лимитом) */}
        <div>
          <label htmlFor="comment">Комментарий к заказу</label>
          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            onBlur={handleBlur}
            rows="3"
            style={getFieldStyle('comment')}
            aria-invalid={Boolean((touched.comment || isSubmitted) && errors.comment)}
            aria-describedby="error-comment counter-comment"
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
            {(touched.comment || isSubmitted) && errors.comment ? (
              <span id="error-comment" role="alert" style={{ color: 'red', fontSize: '12px' }}>{errors.comment}</span>
            ) : <span />}
            <span id="counter-comment" style={{ fontSize: '12px', color: formData.comment.length > 200 ? 'red' : '#666' }}>
              {formData.comment.length} / 200
            </span>
          </div>
        </div>

        <button 
          type="submit" 
          style={{ padding: '12px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', cursor: 'pointer', marginTop: '10px' }}
        >
          Подтвердить заказ
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;