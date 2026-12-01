// Fungsi untuk berpindah ke halaman perhitungan
function navigateTo(method) {
    if (method === 'bisection') {
        console.log("Navigasi ke halaman Bisection...");
        // window.location.href = 'bisection.html'; // Aktifkan jika file sudah ada
        alert("Membuka Kalkulator Bisection");
    } else if (method === 'regula-falsi') {
        console.log("Navigasi ke halaman Regula Falsi...");
        // window.location.href = 'regula-falsi.html'; // Aktifkan jika file sudah ada
        alert("Membuka Kalkulator Regula Falsi");
    }
}