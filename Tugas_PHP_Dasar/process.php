
<?php

// Memeriksa apakah form dikirim menggunakan POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // 1. Mengambil data dari form
    $nama_produk = trim($_POST['nama_produk'] ?? '');
    $harga = trim($_POST['harga'] ?? '');
    $deskripsi = trim($_POST['deskripsi'] ?? '');

    // 2. Validasi data
    if (empty($nama_produk) || empty($harga) || empty($deskripsi)) {

        echo "<h2>Data tidak lengkap!</h2>";
        echo "Semua kolom wajib diisi.";

    } elseif (!is_numeric($harga) || $harga <= 0) {

        echo "<h2>Harga tidak valid!</h2>";
        echo "Harga harus berupa angka lebih dari 0.";

    } else {

        // 3. Menampilkan hasil
        echo "<h2>Produk Berhasil Diproses!</h2>";

        echo "Nama Produk: " . htmlspecialchars($nama_produk) . "<br>";
        echo "Harga Produk: Rp " . htmlspecialchars($harga) . "<br>";
        echo "Deskripsi: " . htmlspecialchars($deskripsi) . "<br>";

    }

} else {

    echo "Silakan isi form terlebih dahulu.";

}

?>

