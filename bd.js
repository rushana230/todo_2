// document.getElementById('myForm').addEventListener('submit', function(event) {
//   event.preventDefault(); // Останавливаем стандартное поведение

//   // Теперь мы можем выполнить собственные проверки и отправку данных
//   const username = document.getElementById('username').value;

//   if (username) {
//     console.log('Данные корректны, можно отправить форму.');
//     // Здесь можно сделать отправку данных
//   } else {
//     console.log('Введите имя пользователя');
//   }
// });

document.getElementById('registrationForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const age = document.getElementById('age').value;
  
  let isValid = true;

  // Проверка имени пользователя
  if (username === '') {
    console.log('Введите имя пользователя');
    isValid = false;
  }

  // Проверка email на наличие символа "@"
  if (!email.includes('@')) {
    console.log('Неверный формат email, должен содержать "@"');
    isValid = false;
  }

  // Проверка длины пароля
  if (password.length < 6) {
    console.log('Пароль должен содержать не менее 6 символов');
    isValid = false;
  }

  // Проверка возраста
  if (isNaN(age) || age < 18 || age > 120) {
    console.log('Введите корректный возраст от 18 до 120');
    isValid = false;
  }

  // Если все поля корректны, данные можно отправить
  if (isValid) {
    console.log('Форма заполнена корректно');
    // Здесь можно выполнить отправку данных
  } else {
    console.log('Проверьте корректность заполнения формы');
  }
});
