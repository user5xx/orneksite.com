const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
checkin.min = localDate;
checkout.min = localDate;

checkin.addEventListener("change", () => {
  if (checkin.value) {
    const nextDay = new Date(checkin.value + "T12:00:00");
    nextDay.setDate(nextDay.getDate() + 1);
    const minCheckout = nextDay.toISOString().split("T")[0];
    checkout.min = minCheckout;
    if (!checkout.value || checkout.value <= checkin.value) checkout.value = minCheckout;
  }
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
}

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!checkin.value || !checkout.value) {
    showToast("Lütfen giriş ve çıkış tarihlerini seçin.");
    return;
  }
  if (checkout.value <= checkin.value) {
    showToast("Çıkış tarihi, giriş tarihinden sonra olmalıdır.");
    return;
  }
  const guestCount = document.getElementById("guests").value;
  const message = `Merhaba, Luna Mare Hotel için rezervasyon bilgisi almak istiyorum.%0A Giriş: ${checkin.value}%0A Çıkış: ${checkout.value}%0A Misafir: ${guestCount}`;
  // Demo numara: Yayına almadan önce kendi WhatsApp numaranızla değiştirin.
  const whatsappNumber = "902521234567";
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank", "noopener");
});
