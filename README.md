# 🎮 TIC TAC TOE - Game Interaktif

Website game Tic Tac Toe yang menarik dengan desain modern dan AI cerdas!

## 🎯 Fitur Utama

- **Bermain melawan AI** - AI yang cerdas dengan strategi optimal
- **Desain Modern** - Interface yang menarik dengan animasi smooth
- **Sistem Penilaian** - Lacak kemenangan, kekalahan, dan seri Anda
- **Responsif** - Dapat dimainkan di semua ukuran layar (desktop, tablet, mobile)
- **Penyimpanan Data** - Skor disimpan di local storage browser

## 🎮 Cara Bermain

1. Buka file `index.html` di browser Anda
2. Klik pada kotak kosong untuk menempatkan ❌ Anda
3. AI akan secara otomatis menempatkan ⭕ mereka
4. Siapa pun yang mendapatkan 3 berturut-turut terlebih dahulu menang
5. Klik "Main Lagi" untuk memulai permainan baru
6. Klik "Reset Skor" untuk mengembalikan poin ke nol

## 🤖 Strategi AI

AI menggunakan strategi berikut untuk bermain optimal:

1. **Cek Kemenangan** - Jika AI dapat menang dalam satu langkah, AI akan segera menang
2. **Blok Lawan** - Jika Anda dapat menang dalam satu langkah, AI akan memblokir Anda
3. **Ambil Tengah** - AI akan mengambil posisi tengah (indeks 4) jika tersedia
4. **Ambil Sudut** - AI akan memprioritaskan sudut (0, 2, 6, 8)
5. **Acak** - Jika tidak ada strategi di atas berlaku, AI akan memilih secara acak

## 📁 Struktur File

```
latihan_Ridho24/
├── index.html     # Struktur HTML
├── style.css      # Styling dan animasi
├── script.js      # Logic game dan AI
└── README.md      # File dokumentasi ini
```

## 🎨 Teknologi yang Digunakan

- **HTML5** - Struktur markup semantik
- **CSS3** - Styling dengan gradient, animasi, dan responsive design
- **JavaScript ES6** - Logic game, AI, dan manajemen data

## ⚡ Fitur Bonus

- ✨ Animasi smooth untuk setiap gerakan
- 🎉 Animasi celebrate saat ada pemenang
- 💾 Penyimpanan skor otomatis menggunakan localStorage
- 📱 Fully responsive design
- 🎨 Gradient warna yang menarik

## 💡 Tips Bermain

- Posisi tengah (4) adalah yang paling strategis
- Sudut sering kali merupakan tempat yang baik untuk dimulai
- Coba untuk membuat ancaman ganda (dua cara untuk menang)

---

**Semoga Anda menikmati permainan ini! Selamat bermain! 🎮**