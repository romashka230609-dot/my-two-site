// ===== Бургер-меню =====
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");
 
if (burgerBtn && navMenu) {
  burgerBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
 
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}
 
// ===== Кнопка "Наверх" =====
const scrollTopBtn = document.getElementById("scrollTopBtn");
 
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });
 
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
 
// ===== Анимация появления элементов =====
const revealElements = document.querySelectorAll(".reveal");
 
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
 
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      element.classList.add("visible");
    }
  });
};
 
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
 
// ===== Валидация формы =====
const bookingForm = document.getElementById("bookingForm");
 
if (bookingForm) {
  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const destinationInput = document.getElementById("destination");
  const dateInput = document.getElementById("date");
  const messageInput = document.getElementById("message");
  const formSuccess = document.getElementById("formSuccess");
 
  const setError = (input, message) => {
    const formGroup = input.parentElement;
    const errorText = formGroup.querySelector(".error-text");
    input.classList.add("error");
    errorText.textContent = message;
  };
 
  const clearError = (input) => {
    const formGroup = input.parentElement;
    const errorText = formGroup.querySelector(".error-text");
    input.classList.remove("error");
    errorText.textContent = "";
  };
 
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
 
  const validatePhone = (phone) => {
    return /^[\d+\s()-]{10,}$/.test(phone);
  };
 
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
 
    formSuccess.textContent = "";
 
    if (nameInput.value.trim().length < 2) {
      setError(nameInput, "Введите имя не короче 2 символов");
      isValid = false;
    } else {
      clearError(nameInput);
    }
 
    if (!validatePhone(phoneInput.value.trim())) {
      setError(phoneInput, "Введите корректный номер телефона");
      isValid = false;
    } else {
      clearError(phoneInput);
    }
 
    if (!validateEmail(emailInput.value.trim())) {
      setError(emailInput, "Введите корректный email");
      isValid = false;
    } else {
      clearError(emailInput);
    }
 
    if (destinationInput.value.trim() === "") {
      setError(destinationInput, "Выберите направление");
      isValid = false;
    } else {
      clearError(destinationInput);
    }
 
    if (dateInput.value.trim() === "") {
      setError(dateInput, "Укажите дату поездки");
      isValid = false;
    } else {
      clearError(dateInput);
    }
 
    if (messageInput.value.trim().length < 5) {
      setError(messageInput, "Комментарий должен быть не короче 5 символов");
      isValid = false;
    } else {
      clearError(messageInput);
    }
 
    if (isValid) {
      formSuccess.textContent = "Спасибо! Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.";
      bookingForm.reset();
    }
  });
}
