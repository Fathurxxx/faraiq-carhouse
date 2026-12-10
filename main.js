let activeCategory = "";
let favorites = JSON.parse(localStorage.getItem('faraiq_favorites')) || [];

function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.className = "category-btn px-5 py-3 rounded-xl border border-gray-200 bg-white font-bold text-sm whitespace-nowrap hover:border-accent hover:text-accent transition shadow-sm";
    if(btn.innerText.toLowerCase() === cat.toLowerCase() || (cat === "" && btn.innerText === "Semua")) {
      btn.className = "category-btn px-5 py-3 rounded-xl border border-accent bg-blue-50 text-accent font-bold text-sm whitespace-nowrap transition shadow-sm";
    }
  });
  renderCars();
}

function renderCars() {
  const grid = document.getElementById("carGrid");
  if (!grid) return;

  let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars;
  let filtered = allCars.filter(c => c.statusUnit !== 'Terjual');

  const search = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const merek = document.getElementById("filterMerek")?.value || "";
  const hargaMin = parseInt(document.getElementById("filterHargaMin")?.value) || 0;
  const hargaMax = parseInt(document.getElementById("filterHargaMax")?.value) || Infinity;
  const tahunMin = parseInt(document.getElementById("filterTahunMin")?.value) || 0;
  const tahunMax = parseInt(document.getElementById("filterTahunMax")?.value) || Infinity;
  const transmisi = document.getElementById("filterTransmisi")?.value || "";

  filtered = filtered.filter(c => {
    const matchSearch = c.brand.toLowerCase().includes(search) || c.model.toLowerCase().includes(search);
    const matchMerek = merek === "" || c.brand === merek;
    const matchHarga = c.price >= hargaMin && c.price <= hargaMax;
    const matchTahun = c.year >= tahunMin && c.year <= tahunMax;
    const matchTransmisi = transmisi === "" || c.trans === transmisi;
    return matchSearch && matchMerek && matchHarga && matchTahun && matchTransmisi;
  });

  const sort = document.getElementById("sortFilter")?.value || "";
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  if(document.getElementById("resultCount")) {
    document.getElementById("resultCount").innerText = `Menampilkan ${filtered.length} mobil`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-20 text-gray-400 font-medium">Mobil tidak ditemukan.</div>`;
    return;
  }

  // Render Card Mobil (FARAIQ STYLE + 2 TOOLTIP)
  grid.innerHTML = filtered.map(car => {
    const isFav = favorites.includes(car.id);
    
    // Simulasi Harga Kredit
    const dp = car.price * 0.3;
    const principal = car.price - dp;
    const monthlyRate = 0.07 / 12;
    const tenor = 60;
    const monthly = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -tenor));
    const totalKredit = car.price + (car.price * 0.15);

    return `
    <div class="bg-white rounded-sm border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full relative group">
      
      <!-- GAMBAR & BADGE -->
      <a href="detail.html?id=${car.id}" class="block relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img src="${car.img}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        
        <!-- Badge Diskon Kiri Bawah -->
        <div class="absolute bottom-0 left-0 bg-[#F4B700] text-[#1A2B4C] px-3 py-1 text-[10px] font-black italic flex items-center gap-1 clip-path-badge">
          <span class="text-red-600">⭐</span> DISKON SPESIAL
        </div>
        
        <!-- Tombol Beli Kanan Bawah -->
        <div class="absolute bottom-0 right-0 bg-[#1A2B4C] text-white px-3 py-1 text-[10px] font-bold">
          << BELI SEKARANG
        </div>

        <!-- Tombol Hati -->
        <button onclick="toggleFav('${car.id}', event)" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition shadow-sm">
          <svg class="w-5 h-5 ${isFav ? 'text-red-500 fill-red-500' : 'text-gray-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
        </button>
      </a>

      <!-- KONTEN CARD -->
      <div class="p-4 flex flex-col flex-grow">
        
        <!-- Badge Certified + Tooltip Trigger -->
        <div class="mb-2 relative group/badge">
          <span class="inline-block border border-gray-300 text-[#1A2B4C] text-[9px] font-bold px-2 py-0.5 rounded-sm flex items-center gap-1 w-max cursor-pointer">
            <span class="bg-[#F4B700] text-[#1A2B4C] rounded-full w-3 h-3 flex items-center justify-center text-[8px]">✓</span> FARAIQ Certified
          </span>

          <!-- TOOLTIP 1: FARAIQ CERTIFIED (Muncul saat hover Badge) -->
          <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-72 bg-[#1A2B4C] text-white text-xs p-4 rounded-lg shadow-2xl opacity-0 invisible group-hover/badge:opacity-100 group-hover/badge:visible transition-all duration-300 z-50 pointer-events-none">
            <div class="flex items-start gap-3 mb-3">
              <div class="w-8 h-8 bg-[#F4B700] rounded-full flex items-center justify-center text-[#1A2B4C] font-bold text-lg shrink-0">✓</div>
              <p class="text-left font-medium leading-tight">Setiap mobil di FARAIQ merupakan <b>FARAIQ Certified</b>. Dimana setiap mobil merupakan mobil berkualitas dan telah melalui proses inspeksi profesional di 175 titik.</p>
            </div>
            <div class="bg-white text-gray-800 p-3 rounded-md text-left">
              <p class="font-bold mb-2 text-[10px]">Mobil FARAIQ Certified termasuk:</p>
              <ul class="space-y-1 text-[10px]">
                <li class="flex items-start gap-1"><span>🛠️</span> 175 Titik Inspeksi</li>
                <li class="flex items-start gap-1"><span>🏷️</span> Harga Pasti, Tidak Ada Biaya Tersembunyi</li>
                <li class="flex items-start gap-1"><span>🛡️</span> Jaminan 5 Hari Uang Kembali</li>
                <li class="flex items-start gap-1"><span>🔧</span> Garansi 1 Tahun (Mesin, Transmisi, AC)</li>
              </ul>
            </div>
            <!-- Panah Bawah -->
            <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#1A2B4C] rotate-45"></div>
          </div>
        </div>

        <!-- Judul & Spesifikasi -->
        <h3 class="font-bold text-[15px] text-[#1A2B4C] leading-tight mb-1">${car.year} ${car.brand} ${car.model}</h3>
        <p class="text-xs text-gray-500 mb-3">${car.km.toLocaleString('id-ID')} km · ${car.trans} · ${car.location}</p>
        
        <!-- Harga -->
        <div class="mt-auto border-t border-gray-100 pt-3">
          
          <div class="flex items-center gap-2 mb-1">
            <p class="text-xs text-[#1A2B4C]">
              Cicilan mulai <span class="font-bold">Rp ${Math.round(monthly/1000000)} Jt/bln</span>
            </p>
            
            <!-- IKON (i) BIRU + TOOLTIP 2 -->
            <div class="relative group/info cursor-help">
              <span class="inline-block bg-blue-500 text-white rounded-full w-3.5 h-3.5 text-center leading-[14px] text-[9px] font-bold">i</span>
              
              <!-- Isi Tooltip Kredit -->
              <div class="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-64 bg-[#1A2B4C] text-white text-[10px] p-4 rounded-lg shadow-2xl opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all duration-300 z-50 pointer-events-none">
                <p class="mb-2">Untuk perhitungan paket kredit, silakan kunjungi Showroom FARAIQ terdekat.</p>
                <p class="mb-2">Perkiraan cicilan bulanan dihitung berdasarkan:</p>
                <ul class="list-disc list-inside mb-2 space-y-0.5">
                  <li>Uang Muka 30%</li>
                  <li>Asuransi TLO</li>
                  <li>Tenor Pinjaman 5 Tahun</li>
                </ul>
                <p class="font-bold mt-2 mb-1">Dokumen Kelengkapan Kredit:</p>
                <ul class="list-disc list-inside space-y-0.5">
                  <li>KTP</li>
                  <li>NPWP</li>
                  <li>Bukti Penghasilan</li>
                  <li>Surat Domisili</li>
                </ul>
                <div class="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#1A2B4C] rotate-45"></div>
              </div>
            </div>

          </div>

          <p class="text-sm font-bold text-red-600 mb-1">Harga Kredit: ${formatRupiah(totalKredit)}</p>
          <p class="text-sm font-bold text-gray-600">Harga Cash: ${formatRupiah(car.price)}</p>
        </div>
      </div>
    </div>
  `}).join("");
}

function toggleFav(id, event) {
  event.preventDefault();
  if (favorites.includes(id)) { favorites = favorites.filter(fav => fav !== id); } 
  else { favorites.push(id); }
  localStorage.setItem('faraiq_favorites', JSON.stringify(favorites));
  renderCars();
}

function resetFilter() {
  if(document.getElementById("searchInput")) document.getElementById("searchInput").value = "";
  if(document.getElementById("filterMerek")) document.getElementById("filterMerek").value = "";
  if(document.getElementById("filterHargaMin")) document.getElementById("filterHargaMin").value = "";
  if(document.getElementById("filterHargaMax")) document.getElementById("filterHargaMax").value = "";
  if(document.getElementById("filterTahunMin")) document.getElementById("filterTahunMin").value = "";
  if(document.getElementById("filterTahunMax")) document.getElementById("filterTahunMax").value = "";
  setCategory("");
}

window.onload = () => { setCategory(""); };