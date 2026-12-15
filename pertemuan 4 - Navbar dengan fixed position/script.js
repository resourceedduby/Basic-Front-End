// Jalankan fungsi setiap kali halaman di-scroll
window.addEventListener("scroll", function () {
  // Mengambil elemen HTML yang memiliki class "navbar"
  const navbar = document.querySelector(".navbar");

  // Mengecek apakah halaman sudah di-scroll lebih dari 100vh
  if (window.scrollY > 100) {
    // Jika sudah lebih dari 100px,
    // tambahkan class "scrolled" ke navbar
    navbar.classList.add("scrolled");
  } else {
    // Jika scroll masih 100px atau kurang,
    // hapus class "scrolled" dari navbar
    navbar.classList.remove("scrolled");
  }
});
