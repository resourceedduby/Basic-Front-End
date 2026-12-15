// DOM adalah cara JavaScript melihat dan mengatur isi halaman web.

// Mengambil elemen HTML menggunakan document.querySelector() dan document.getElementById().
let judul = document.getElementById("judul");
let paragraf = document.querySelector("#paragraf");

// Menyimpan warna awal sebelum diubah
let warnaAwalJudul = judul.style.color || "black";
let warnaAwalParagraf = paragraf.style.color || "black";

// Mengubah konten elemen menggunakan innerHTML dan textContent.
function ubahWarna() {
  if (judul.style.color === "blue") {
    // Kembalikan ke warna awal jika sudah berubah
    judul.style.color = warnaAwalJudul;
    paragraf.innerHTML = "Warna teks kembali ke semula!";
  } else {
    // Ubah warna dan teks
    judul.style.color = "blue";
    paragraf.innerHTML = "Warna teks telah diubah!";
  }
}

// Mengubah konten elemen menggunakan innerHTML dan textContent.
// function ubahWarna() {
//   judul.style.color = "blue";
//   paragraf.innerHTML = "Warna teks telah diubah!";
// }

// Menambahkan dan menghapus elemen.
// function tambahParagraf() {
//   let newParagraf = document.createElement("p");
//   newParagraf.textContent = "Paragraf baru ditambahkan!";
//   newParagraf.classList.add("highlight"); // Menambahkan kelas CSS

//   document.body.appendChild(newParagraf);
// }

// menggunakan input prompt
function tambahParagraf() {
  // Meminta input teks dari pengguna
  let isiParagraf = prompt("Masukkan isi paragraf:");

  // Membuat elemen paragraf baru
  let newParagraf = document.createElement("p");

  // Mengisi paragraf dengan teks dari prompt
  newParagraf.textContent = isiParagraf;

  // Menambahkan class highlight
  newParagraf.classList.add("highlight");

  // Menambahkan paragraf ke dalam HTML
  document.body.appendChild(newParagraf);
}

function hapusParagraf() {
  let paragrafTerakhir = document.querySelector("p:last-child");
  if (paragrafTerakhir) {
    paragrafTerakhir.remove();
  }
}

// Menghapus elemen dengan konfirmasi.
// function hapusParagraf() {
//   let paragrafTerakhir = document.querySelector("p:last-child");

//   if (paragrafTerakhir) {
//     let konfirmasi = confirm("Apakah Anda yakin ingin menghapus paragraf terakhir?");

//     if (konfirmasi) {
//       paragrafTerakhir.remove();
//       alert("Paragraf terakhir telah dihapus!");
//     } else {
//       alert("Penghapusan paragraf dibatalkan.");
//     }
//   } else {
//     alert("Tidak ada paragraf yang bisa dihapus!");
//   }
// }

// Menangani peristiwa (event) dengan JavaScript.
// Contoh: Mengubah warna teks saat di-klik.
// judul.addEventListener("click", function () {
//   judul.style.color = "green";
// });
