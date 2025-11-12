// Fungsi untuk mengganti halaman
function showPage(pageId) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Tampilkan halaman yang dipilih
    document.getElementById(pageId).classList.add('active');
    
    // Update navigasi aktif
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
}

// Event listener untuk navigasi
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const pageId = this.getAttribute('data-page');
        showPage(pageId);
    });
});

// Event listener untuk tombol di home
document.querySelector('.home-content .btn').addEventListener('click', function() {
    showPage('produk');
});

// Event listener untuk tombol beli di produk
document.querySelectorAll('.product-card .btn').forEach(button => {
    button.addEventListener('click', function() {
        alert('Terima kasih! Produk telah ditambahkan ke keranjang belanja.');
    });
});

// Toggle menu mobile
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animasi hamburger
    hamburger.classList.toggle('active');
});

// Tutup menu mobile setelah klik link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Animasi hamburger
document.querySelector('.hamburger').addEventListener('click', function() {
    this.classList.toggle('active');
});

// Inisialisasi halaman pertama
document.addEventListener('DOMContentLoaded', function() {
    showPage('home');
});