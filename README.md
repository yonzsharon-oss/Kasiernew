# Kasiernew

Aplikasi kasir sederhana berbasis web (HTML, CSS, dan JavaScript murni).
Tidak perlu instalasi atau server — cukup buka file `index.html` di browser.

## Fitur

- Daftar produk dengan harga
- Tambah produk baru langsung dari halaman
- Keranjang: tambah/kurangi jumlah item
- Hitung total, uang dibayar, dan kembalian otomatis
- Tombol bayar dan kosongkan keranjang

## Cara Menjalankan

1. Clone repo ini, atau unduh sebagai ZIP.
2. Buka `index.html` di browser.

Atau jalankan server lokal:

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000

## Struktur

- `index.html` — halaman utama
- `style.css` — tampilan
- `app.js` — logika kasir

## Berikutnya

- GitHub Actions untuk pemeriksaan otomatis (direncanakan)
