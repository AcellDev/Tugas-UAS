function cekNilai() {
    let skor = 0;

    let benar = document.querySelectorAll('input[value="benar"]:checked');
    skor = benar.length * 20;
    let hasil = document.getElementById("hasil");

    if (skor > 70) {
        hasil.innerHTML = "Nilai kamu: " + skor + " (LULUS)";
    } else {
        hasil.innerHTML = "Nilai kamu: " + skor + " (TIDAK LULUS)";
    }
}
