// untuk membuat tampilan mobail 
function cekLayar() {
    if (window.innerWidth < 768) {
        document.body.classList.add("mobile");
    } else {
        document.body.classList.remove("mobile");
    }
}
// Jalankan fungsi saat halaman pertama dimuat (load) dan saat layar diubah ukurannya (resize)
window.addEventListener("load", cekLayar);
window.addEventListener("resize", cekLayar);


/* ==========================================================================
   2. FITUR SLIDER TESTIMONI
   Fungsi: Menggeser kontainer testimoni ke kanan dan ke kiri sebesar 250 pixel.
   ========================================================================== */
let scrollAmount = 0; // Menyimpan posisi koordinat geser slider

function slideRight() {
    const container = document.getElementById("testi");
    scrollAmount -= 250; // Geser ke kanan (koordinat minus)
    container.style.transform = "translateX(" + scrollAmount + "px)";
}

function slideLeft() {
    const container = document.getElementById("testi");
    scrollAmount += 250; // Geser kembali ke kiri (koordinat plus)

    if (scrollAmount > 0) {
        scrollAmount = 0; // Batasi agar tidak bisa digeser kebablasan ke kiri
    }
    container.style.transform = "translateX(" + scrollAmount + "px)";
}


function bukaResep(provinsi) {
    const modal = document.getElementById("modalResep");
    const judul = document.getElementById("judulResep");
    const isi = document.getElementById("isiResep");

    judul.innerText = "Daftar Resep " + provinsi;
    isi.innerHTML = daftarResep[provinsi] || "<p>Resep belum tersedia.</p>"; // Proteksi jika data kosong
    modal.style.display = "block"; // Memunculkan modal
}

function tutupResep() {
    document.getElementById("modalResep").style.display = "none"; // Menyembunyikan modal
}

// Menutup modal secara otomatis jika pengguna mengeklik area luar kotak putih modal
window.onclick = function(event) {
    const modal = document.getElementById("modalResep");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


/* ==========================================================================
   4. ANIMASI ANGKA BERJALAN (COUNTER EFFECT)
   Fungsi: Menggerakkan angka statistik dari 0 hingga target saat ter-scroll.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');

    const mulaiAnimasi = (counter) => {
        // Ambil angka target dari atribut 'data-target' di HTML
        let target = parseInt(counter.getAttribute('data-target'), 10);
        
        // Cadangan (Fallback): Jika data-target lupa diisi di HTML, sistem otomatis menebak nilainya
        if (isNaN(target)) {
            const textHTML = counter.nextElementSibling?.innerText || '';
            if (textHTML.includes('RESEP')) target = 32;
            else if (textHTML.includes('PULAU')) target = 4;
            else if (textHTML.includes('BAHAN')) target = 100;
            else target = 10; 
        }

        let count = 0;
        const duration = 1500; // Total durasi animasi (1.8 detik)
        const stepTime = Math.max(Math.floor(duration / target), 20); // Menghitung interval kecepatan

        // Menjalankan perulangan penambahan angka menggunakan setInterval
        counter.timerId = setInterval(() => {
            count++;

            // Jika target 100, tambahkan simbol persen (%), jika tidak tampilkan angkinya saja
            counter.innerText = (target === 100) ? count + '%' : count;

            // Hentikan animasi jika hitungan sudah mencapai target angka
            if (count >= target) {
                clearInterval(counter.timerId);
            }
        }, stepTime);
    };

    const hentikanDanReset = (counter) => {
        if (counter.timerId) clearInterval(counter.timerId);
        counter.innerText = '0'; // Kembalikan ke angka 0 saat tidak terlihat di layar
    };

    // IntersectionObserver: Fitur canggih untuk mendeteksi elemen masuk ke layar saat di-scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                mulaiAnimasi(entry.target); // Jalankan animasi jika elemen terlihat 20% di layar
            } else {
                hentikanDanReset(entry.target); // Reset ke 0 jika elemen keluar dari layar
            }
        });
    }, { threshold: 0.1 });

    // Perintahkan observer untuk mengawasi seluruh class .counter
    counters.forEach(counter => observer.observe(counter));
});




// fungsi untuk memasukan data kita 

// Mengambil elemen-elemen DOM yang dibutuhkan
const formServis = document.getElementById('formServis');
const tabelData = document.getElementById('tabelData');
const editIndexInput = document.getElementById('editIndex');
const btnSubmit = document.getElementById('btnSubmit');
const btnBatal = document.getElementById('btnBatal');
const formTitle = document.getElementById('formTitle');
const notifikasi = document.getElementById('notifikasi');
const notifText = document.getElementById('notifText');

// Memuat data pertama kali ketika halaman selesai dimuat
document.addEventListener('DOMContentLoaded', tampilkanData);

// Mengambil data dari LocalStorage web browser
function ambilDataDariStorage() {
    const data = localStorage.getItem('noeFoodDataServis');
    return data ? JSON.parse(data) : [];
}

// Menampilkan data pelanggan ke dalam tabel HTML
function tampilkanData() {
    const listServis = ambilDataDariStorage();
    tabelData.innerHTML = '';

    if (listServis.length === 0) {
        tabelData.innerHTML = `<tr><td colspan="4" class="text-center text-muted py-4">Belum ada pelanggan terdaftar.</td></tr>`;
        return;
    }

    listServis.forEach((item, index) => {
        const baris = document.createElement('tr');
        baris.innerHTML = `
            <td>${index + 1}</td>
            <td class="fw-semibold text-dark">${item.nama}</td>
            <td>${item.email}</td>
            <td class="text-center">
                <button class="btn btn-sm btn-warning me-1 px-3 fw-semibold text-dark" onclick="editData(${index})">
                    <i class="bi bi-pencil-square"></i> Ubah
                </button>
                <button class="btn btn-sm btn-danger px-3 fw-semibold text-white" onclick="hapusData(${index})">
                    <i class="bi bi-trash-fill"></i> Hapus
                </button>
            </td>
        `;
        tabelData.appendChild(baris);
    });
}

// Event handler saat formulir dikirimkan (Submit)
formServis.addEventListener('submit', function(event) {
    event.preventDefault();
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const index = parseInt(editIndexInput.value);
    let listServis = ambilDataDariStorage();

    if (index === -1) {
        // Mode: Tambah Data Baru
        listServis.push({ nama: nama, email: email });
        showNotif("Akun berhasil ditambahkan!");
    } else {
        // Mode: Edit / Update Data Lama
        listServis[index] = { nama: nama, email: email };
        showNotif("Data berhasil diperbarui!");
        resetForm();
    }

    localStorage.setItem('noeFoodDataServis', JSON.stringify(listServis));
    tampilkanData();
    formServis.reset();
});

// Menyiapkan formulir untuk mode edit data
function editData(index) {
    const listServis = ambilDataDariStorage();
    const dataDipilih = listServis[index];

    document.getElementById('nama').value = dataDipilih.nama;
    document.getElementById('email').value = dataDipilih.email;
    editIndexInput.value = index;

    formTitle.innerText = "Ubah Data Servis";
    btnSubmit.innerHTML = `<i class="bi bi-check-lg me-2"></i>Perbarui Data`;
    btnSubmit.style.background = "#ffc107";
    btnSubmit.style.color = "#222";
    btnBatal.classList.remove('d-none');
    
    // Efek scroll halus ke arah form input agar pengguna tahu form sudah siap diisi
    window.scrollTo({ top: formServis.offsetTop - 120, behavior: 'smooth' });
}

// Menghapus data pelanggan berdasarkan indeks baris
function hapusData(index) {
    if (confirm("Apakah Anda yakin ingin menghapus data pelanggan ini?")) {
        let listServis = ambilDataDariStorage();
        listServis.splice(index, 1);
        
        localStorage.setItem('noeFoodDataServis', JSON.stringify(listServis));
        tampilkanData();
        showNotif("Data berhasil dihapus!");
        resetForm();
    }
}

// Mengembalikan tampilan form ke kondisi semula (Pendaftaran Baru)
function resetForm() {
    formServis.reset();
    editIndexInput.value = "-1";
    formTitle.innerText = "Pendaftaran Akun Servis";
    btnSubmit.innerHTML = `<i class="bi bi-plus-circle me-2"></i>Simpan Data`;
    btnSubmit.style.background = "#222";
    btnSubmit.style.color = "#fff";
    btnBatal.classList.add('d-none');
}

// Menampilkan kotak alert notifikasi sukses selama 3 detik
function showNotif(pesan) {
    notifText.innerText = pesan;
    notifikasi.classList.remove('d-none');
    setTimeout(() => {
        notifikasi.classList.add('d-none');
    }, 3000);
}