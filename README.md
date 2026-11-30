# Until We Meet Again — Version 3

## Asset yang sudah dipasang
- `assets/opening-background.jpg` adalah background opening yang kamu kirim (langit, bubbles, dan bukit rumput).

## Tambahkan video
Taruh video hasil edit kamu di `assets/` dengan nama `memories.mp4`.

## Personalisasi teks
Buka `index.html`, lalu ganti:
- `[NAMA TEMAN]`
- `[NAMAMU]`
- Isi surat dan pesan penutup sesuai cerita kalian.

## Alur website
1. Link dibuka → background opening tampil.
2. Pengunjung klik gift box → animasi tutup hadiah terbuka.
3. Opening berganti ke video, lalu video otomatis dicoba diputar.
4. Setelah video selesai, video tetap terlihat dan petunjuk "SCROLL DOWN TO CONTINUE" muncul dengan animasi panah.
5. Pengunjung scroll sendiri untuk membaca surat dan pesan penutup.

## Upload ke GitHub
Upload semua isi folder project ke repository GitHub. Pastikan `index.html` berada di root repository. Hubungkan repo ke Netlify atau aktifkan GitHub Pages.

Catatan: autoplay dimulai setelah klik tombol hadiah. Jika browser/perangkat memblokir autoplay, periksa pengaturan video/perangkat. File video harus berada di `assets/memories.mp4`.


## Update versi 4
Judul OPEN THE GIFT! sekarang menggunakan SVG text-on-path agar huruf mengikuti lengkungan seperti referensi, dengan font bubble tebal, isi merah, outline putih, dan bayangan.


## Update gift box 3D
Gift box diperbarui menjadi konstruksi CSS 3D dengan bidang depan, samping, atas, tutup, dan pita emas. Sudut pandang three-quarter, highlight dan bayangan memberi kesan volume; saat diklik, tutup terangkat dan berputar.


## Update versi 6 — Mobile-first
Website dioptimalkan untuk pengunjung yang membuka QR code lewat HP:
- Area utama mengikuti lebar layar HP dan tinggi viewport.
- Opening menggunakan background portrait dan posisi elemen responsif.
- Video memenuhi layar HP tanpa memotong frame video (`object-fit: contain`).
- Area surat dan penutup nyaman dibaca di layar kecil.
- Jika dibuka dari laptop, website tampil sebagai preview halaman mobile dengan lebar maksimum 480px.
- Tidak perlu membuat QR code berbeda untuk tiap ukuran layar; gunakan satu URL GitHub Pages/Netlify.
