var inputGram = document.getElementById("emas-gram"); 
var tombol = document.getElementById("hitung");       
var hasil = document.getElementById("hasil");        
var historyList = document.getElementById("history"); 

// 2. Harga emas per gram
var hargaEmasRupiah = 2313000; 

// 3. Fungsi menampilkan history dari localStorage
function muatHistory() {
  var data = localStorage.getItem("zakatHistory");
  var list = data ? JSON.parse(data) : [];

  historyList.innerHTML = ""; // kosongkan list dulu
  for (var i = 0; i < list.length; i++) {
    var li = document.createElement("li");
    li.textContent = list[i];
    historyList.appendChild(li);
  }
}

// 4. Fungsi menyimpan history ke localStorage
function simpanHistory(text) {
  var data = localStorage.getItem("zakatHistory");
  var list = data ? JSON.parse(data) : [];

  list.unshift(text); // tambah data baru di depan
  if (list.length > 10) list.pop(); 

  localStorage.setItem("zakatHistory", JSON.stringify(list));
  muatHistory(); // tampilkan ulang
}

// 5. Event tombol Hitung
tombol.addEventListener("click", function () {
  var emas = parseFloat(inputGram.value);
  var nisab = 85; // batas wajib zakat

  // validasi input
  if (isNaN(emas) || emas <= 0) {
    hasil.textContent = "Masukkan jumlah emas yang benar!";
    return;
  }

  if (emas < nisab) {
    hasil.textContent = "Belum wajib zakat (emas kurang dari 85 gram).";
    simpanHistory("Emas " + emas + " gram - belum wajib zakat.");
  } else {
    var zakatGram = emas * 0.025;
    var zakatRupiah = zakatGram * hargaEmasRupiah;

    hasil.textContent =
      "Zakat wajib: " +
      zakatGram.toFixed(2) +
      " gram ( Rp " +
      zakatRupiah.toLocaleString("id-ID") +
      ")";
    simpanHistory(
      "Emas " +
        emas +
        " gram → Zakat " +
        zakatGram.toFixed(2) +
        " gr (Rp " +
        zakatRupiah.toLocaleString("id-ID") +
        ")"
    );
  }

  inputGram.value = ""; // kosongkan input
});


    