// untuk menganti mode
const gantiMode = document.getElementById('ganti-mode');
const ikonMode = document.getElementById('ikon-mode'); // Mengambil elemen ikon

gantiMode.addEventListener('click', function() {
    const body = document.body;
    body.classList.toggle('light-mode');

    // Jika mode terang aktif, ganti ikon jadi Bulan
    if (body.classList.contains('light-mode')) {
        ikonMode.classList.remove('fa-sun');
        ikonMode.classList.add('fa-moon');
    } 
    // Jika kembali ke mode gelap, ganti ikon jadi Matahari lagi
    else {
        ikonMode.classList.remove('fa-moon');
        ikonMode.classList.add('fa-sun');
    }
});



// MENGUBAH INFORMASI

// untuk image view
const viewImage = document.getElementById('image-view');
const inputFileImg = document.getElementById('input-img');
const dropArea = document.getElementById('label-input-img');

inputFileImg.addEventListener('change', uploadImage);

let currentPreviewUrl = null;

function uploadImage() {
    if (inputFileImg.files && inputFileImg.files.length > 0) {
        if (currentPreviewUrl) {
            URL.revokeObjectURL(currentPreviewUrl);
        }
        currentPreviewUrl = URL.createObjectURL(inputFileImg.files[0]);
        viewImage.style.backgroundImage = `URL(${currentPreviewUrl})`;

        // hapus img dan span setelah background gambar dipasang
        const imgIcon = viewImage.querySelector('img');
        const teksSpan = viewImage.querySelector('span');

        if (imgIcon) {
            viewImage.removeChild(imgIcon);
        }
        if (teksSpan) {
            viewImage.removeChild(teksSpan);
        }
    }
};

dropArea.addEventListener('dragover', function(e){
    e.preventDefault();
});

dropArea.addEventListener('drop', function(e){
    e.preventDefault();
    inputFileImg.files = e.dataTransfer.files;
    uploadImage();
});

// btn apply
const btnApply = document.getElementById('btn-apply');

// mengambil id informasi default
// profile
const namaKarakter = document.getElementById('nama-karakter');
const titleKarakter = document.getElementById('title-karakter');
const roleKarakter = document.getElementById('role-karakter');
const deskripsiKarakter = document.getElementById('deskripsi-karakter');
// stats
const hpKarakter = document.getElementById('hp-karakter');
const atkKarakter = document.getElementById('atk-karakter');
const defKarakter = document.getElementById('def-karakter');


// mengambil berbagai input form
// nama & title
const inputNama = document.getElementById('input-nama');
const inputTitle = document.getElementById('input-title');
// stats
const inputHp = document.getElementById('input-hp');
const inputAtk = document.getElementById('input-atk');
const inputDef = document.getElementById('input-def');
// role
const inputRole = document.getElementById('input-role');
//deskripsi
const inputDeskripsi = document.getElementById('ubah-deskripsi');
//img profile
const profileUser = document.getElementById('profile-pic');


// action btn apply
btnApply.addEventListener('click', function() {
    // ambil element
    const namaBaru = inputNama.value.trim();
    const titleBaru = inputTitle.value.trim();
    const hpStats = inputHp.value.trim();
    const atkStats = inputAtk.value.trim();
    const defStats = inputDef.value.trim();
    const roleBaru = inputRole.value.trim();
    const deskripsiBaru = inputDeskripsi.value.trim();

    // validasi input kosong
    if (namaBaru === "" || titleBaru === "" || hpStats === "" || atkStats === "" || defStats === "" || roleBaru === "" || deskripsiBaru === "") {
        alert("Harap diisi atau dilengkapi informasinya terlebih dahulu !");
        return;
    }

    // validasi panjang nama & title
    if (namaBaru.length > 20 || titleBaru.length > 20) {
        alert("Nama atau title tidak boleh lebih dari 20 huruf !");
        return;
    }

    // validasi stats harus angka
    if (isNaN(hpStats) || isNaN(atkStats) || isNaN(defStats)) {
        alert("HP, ATK, dan DEF harus berupa angka !");
        return;
    }

    // validasi panjang angka stats
    if (hpStats.length > 7 || atkStats.length > 7 || defStats.length > 7) {
        alert("Stats error !\nAnda terlalu overpower !");
        return;
    }

    // validasi deskripsi jangan terlalu panjang (opsional)
    if (deskripsiBaru.length > 300) {
        alert("Deskripsi maksimal 300 karakter !");
        return;
    }

    // menaruh informasi
    namaKarakter.textContent = namaBaru;
    titleKarakter.textContent = titleBaru;
    profileUser.alt = `${namaBaru}, ${titleBaru} — gambar karakter fantasy`;
    roleKarakter.textContent = roleBaru;
    hpKarakter.textContent = hpStats;
    atkKarakter.textContent = atkStats;
    defKarakter.textContent = defStats;
    deskripsiKarakter.textContent = deskripsiBaru;

    // reset input
    inputNama.value = "";
    inputTitle.value = "";
    inputRole.value = "";
    inputHp.value = "";
    inputAtk.value = "";
    inputDef.value = "";
    inputDeskripsi.value = "";

    // menerapkan gambar ke profile card
    if (inputFileImg.files && inputFileImg.files.length > 0) {
        // Hapus URL object lama jika ada (mencegah memory leak)
        if (profileUser.src.startsWith('blob:')) {
            URL.revokeObjectURL(profileUser.src);
        }
        profileUser.src = URL.createObjectURL(inputFileImg.files[0]);
        
        // reset tampilan upload area kembali ke kondisi semula
        viewImage.style.backgroundImage = ''; // hapus background image yang sempat dipasang

        // buat ulang elemen img (icon upload)
        const imgBaru = document.createElement('img');
        imgBaru.setAttribute('src', 'img/upload-img.png');
        imgBaru.setAttribute('alt', 'Ikon upload gambar karakter fantasy');

        // buat ulang elemen span (teks instruksi)
        const spanBaru = document.createElement('span');
        spanBaru.textContent = 'Click or drag image to upload';

        // masukin lagi ke dalam #image-view
        viewImage.appendChild(imgBaru);
        viewImage.appendChild(spanBaru);

        // reset input file juga, biar bisa upload gambar yang sama lagi kalau perlu
        inputFileImg.value = '';
        
        // hapus preview url
        if (currentPreviewUrl) {
            URL.revokeObjectURL(currentPreviewUrl);
            currentPreviewUrl = null;
        }
    } else {
        alert("Jangan lupa upload gambar karakter juga!");
        return; // Hentikan proses jika tidak ada gambar
    }
});


// ADD SKILL
const inputSkill = document.getElementById('skill-input');
const btnAddSkill = document.getElementById('add-skill');
const listSkills = document.querySelector('.list-skills');

btnAddSkill.addEventListener('click', function() {
    const skillBaru = inputSkill.value.trim(); // trim buat hapus spasi di awal/akhir

    // validasi kosong
    if (skillBaru === "") {
        alert("Skill tidak boleh kosong !");
        return;
    }

    // validasi panjang karakter
    if (skillBaru.length > 15) {
        alert("Nama skill maksimal 15 karakter !");
        return;
    }

    if (skillBaru.length < 3) {
        alert("Nama skill minimal 3 karakter !");
        return;
    }

    // validasi tidak boleh ada angka
    if (/[0-9]/.test(skillBaru)) {
        alert("Nama skill tidak boleh mengandung angka !");
        return;
    }

    // validasi cuma huruf dan spasi (opsional, biar tidak ada simbol aneh)
    if (!/^[a-zA-Z\s]+$/.test(skillBaru)) {
        alert("Nama skill hanya boleh berisi huruf !");
        return;
    }

    // validasi duplikat - cek apakah skill udah ada
    const skillSekarang = listSkills.querySelectorAll('span');
    for (let i = 0; i < skillSekarang.length; i++) {
        if (skillSekarang[i].textContent.toLowerCase() === skillBaru.toLowerCase()) {
            alert("Skill ini sudah ada !");
            return;
        }
    }

    // validasi maksimal jumlah skill (opsional, biar tidak kebanyakan)
    if (skillSekarang.length >= 8) {
        alert("Maksimal 8 skill aktif !");
        return;
    }

    // bikin elemen skill baru
    const spanBaru = document.createElement('span');
    spanBaru.textContent = skillBaru;

    // masukin ke list
    listSkills.appendChild(spanBaru);

    // reset input
    inputSkill.value = "";
});

// Inisialisasi AOS (Animate On Scroll)
AOS.init({
    duration: 700,      // Durasi animasi yang halus (700ms)
    easing: 'ease-out',  // Transisi mulus melambat di akhir
    once: true,         // Animasi hanya dipicu sekali saat elemen di-scroll masuk layar
    offset: 100         // Dipicu saat elemen berjarak 100px dari bagian bawah viewport
});