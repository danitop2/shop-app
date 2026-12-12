export function validateCheckoutForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Введите имя и фамилию';
  }

  if (!values.email.includes('@') || values.email.length < 5) {
    errors.email = 'Введите корректный email';
  }

  if (values.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Телефон должен содержать минимум 10 цифр';
  }

  if (!values.address.trim()) {
    errors.address = 'Введите адрес доставки';
  }

  // Мягкий лимит на комментарий (200 символов)
  if (values.comment.length > 200) {
    errors.comment = 'Комментарий не должен превышать 200 символов';
  }

  return errors;
}