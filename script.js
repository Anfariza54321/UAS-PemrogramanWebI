function hitungSkor() {
  // Kunci jawaban
  const kunciJawaban = {
    q1: "b",
    q2: "a",
  };

  let skor = 0;
  let totalSoal = 2;

  // Ambil jawaban dari pilihan user
  const q1Selected = document.querySelector('input[name="q1"]:checked');
  const q2Selected = document.querySelector('input[name="q2"]:checked');

  // Validasi apakah semua soal sudah dijawab
  if (!q1Selected || !q2Selected) {
    alert("Harap jawab semua pertanyaan kuis terlebih dahulu!");
    return;
  }

  // Hitung skor
  if (q1Selected.value === kunciJawaban.q1) skor += 50;
  if (q2Selected.value === kunciJawaban.q2) skor += 50;

  // Tampilkan hasil di elemen HTML
  const elemenHasil = document.getElementById("hasilKuis");
  elemenHasil.classList.remove("d-none"); // Hapus class d-none agar elemen terlihat

  if (skor === 100) {
    elemenHasil.className = "alert alert-success mt-4";
    elemenHasil.innerHTML = `<strong>Selamat! Skor Anda: ${skor}/100</strong><br>Pemahaman dasar otomotif Anda sangat baik!`;
  } else {
    elemenHasil.className = "alert alert-warning mt-4";
    elemenHasil.innerHTML = `<strong>Skor Anda: ${skor}/100</strong><br>Silakan pelajari kembali materi di atas dan coba lagi.`;
  }
}
