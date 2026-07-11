// Mengawal logik pemiihan item ke dalam beg pesanan
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mengisytiharkan pembolehubah bagi menyimpan jumlah kuantiti
    let totalItems = 0;
    
    // 2. Mengambil elemen DOM bagi paparan nombor pada navbar
    const cartCountElement = document.getElementById('cart-count');
    
    // 3. Mengambil semua butang "Tambah" yang ada di dalam menu
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    
    // 4. Menambah fungsi pengesan klik (Event Listener) pada setiap butang
    addButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            
            // Tambah nilai kuantiti keseluruhan
            totalItems += 1;
            
            // Kemaskini paparan nombor pada beg di navbar
            cartCountElement.textContent = totalItems;
            
            // Mengambil nama kopi bagi tujuan maklum balas (pop-up)
            const cardBody = event.target.closest('.menu-info');
            const coffeeName = cardBody.querySelector('h3').textContent;
            
            // Paparkan notifikasi ringkas kepada pengguna
            alert(`${coffeeName} berjaya ditambah ke dalam beg!`);
        });
    });
});