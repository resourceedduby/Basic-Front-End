// IF Statement
let num = 10;
if (num > 0) {
  document.getElementById("output").innerHTML += "Angka positif<br>";
} else if (num < 0) {
  document.getElementById("output").innerHTML += "Angka negatif<br>";
} else {
  document.getElementById("output").innerHTML += "Angka nol<br>";
}

// Switch Statement
let day = "Monday";
switch (day) {
  case "Monday":
    document.getElementById("output").innerHTML += "Hari Senin<br>";
    break;
  case "Tuesday":
    document.getElementById("output").innerHTML += "Hari Selasa<br>";
    break;
  default:
    document.getElementById("output").innerHTML += "Hari lainnya<br>";
}

// Operator Perbandingan
let x = 5;
let y = "5";
if (x == y) {
  document.getElementById("output").innerHTML += "Nilai sama<br>";
} else {
  document.getElementById("output").innerHTML += "Nilai berbeda<br>";
}

// Looping
let numbers = [1, 2, 3, 4, 5];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
document.getElementById("output").innerHTML += "Total: " + sum + "<br>";

// Rata-rata
let grades = [85, 90, 78, 92, 88];
let total = 0;
for (let i = 0; i < grades.length; i++) {
  total += grades[i];
}
let average = total / grades.length;
document.getElementById("output").innerHTML +=
  "Rata-rata nilai: " + average + "<br>";

// Validasi Input
let userInput = prompt("Masukkan angka:");
if (!isNaN(userInput)) {
  document.getElementById("output").innerHTML +=
    "Input valid: " + userInput + "<br>";
} else {
  document.getElementById("output").innerHTML += "Input tidak valid<br>";
}
