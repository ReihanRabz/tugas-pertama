
-- =============================================
-- TUGAS MYSQL E-COMMERCE
-- DATABASE: TOKO
-- =============================================


-- =============================================
-- 1. MEMBUAT DATABASE
-- =============================================

CREATE DATABASE toko;

USE toko;


-- =============================================
-- 2. MEMBUAT TABEL PRODUCTS
-- =============================================

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_produk VARCHAR(255) NOT NULL,
    deskripsi VARCHAR(255),
    harga INT NOT NULL,
    stok INT NOT NULL
);


-- =============================================
-- 3. MEMBUAT TABEL USERS
-- =============================================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
);


-- =============================================
-- 4. MEMBUAT TABEL ORDERS
-- =============================================

CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    product_id INT,
    quantity INT NOT NULL,
    total INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);


-- =============================================
-- 5. MENAMPILKAN TABEL
-- =============================================

SHOW TABLES;


-- =============================================
-- 6. CREATE - MENAMBAHKAN PRODUK
-- =============================================

INSERT INTO products
(nama_produk, deskripsi, harga, stok)
VALUES
('Atomic Habits', 'Buku pengembangan diri karya James Clear', 125000, 20),
('The Psychology of Money', 'Buku tentang psikologi keuangan', 110000, 15),
('Laskar Pelangi', 'Novel karya Andrea Hirata', 95000, 25),
('Bumi Manusia', 'Novel karya Pramoedya Ananta Toer', 120000, 10),
('Rich Dad Poor Dad', 'Buku edukasi keuangan Robert Kiyosaki', 115000, 18);


-- =============================================
-- 7. READ - MENAMPILKAN SEMUA PRODUK
-- =============================================

SELECT * FROM products;


-- =============================================
-- 8. READ - MENAMPILKAN NAMA DAN HARGA
-- =============================================

SELECT nama_produk, harga
FROM products;


-- =============================================
-- 9. UPDATE - SIMULASI PENJUALAN
-- MENGURANGI STOK PRODUK
-- =============================================

UPDATE products
SET stok = stok - 3
WHERE id = 1;

UPDATE products
SET stok = stok - 5
WHERE id = 2;

UPDATE products
SET stok = stok - 2
WHERE id = 3;


-- =============================================
-- 10. READ - MEMERIKSA SISA STOK
-- =============================================

SELECT nama_produk, stok
FROM products;


-- =============================================
-- 11. DELETE - MENGHAPUS PRODUK
-- =============================================

DELETE FROM products
WHERE id = 5;


-- =============================================
-- 12. FINAL CHECK - HASIL AKHIR
-- =============================================

SELECT * FROM products;
