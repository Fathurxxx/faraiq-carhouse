const userStr = localStorage.getItem('user');
if (!userStr) { window.location.href = 'login.html'; } 
const user = JSON.parse(userStr);

document.getElementById('userNameSide').innerText = user.name;
document.getElementById('userInitial').innerText = user.name.charAt(0);
document.getElementById('welcomeText').innerText = `Halo, ${user.name}!`;
document.getElementById('roleBadge').innerText = user.role;

function logout() { localStorage.removeItem('user'); window.location.href = 'index.html'; }

// ==========================================
// 1. SETUP ROLE
// ==========================================
const viewOwner = document.getElementById('view-owner');
const viewSales = document.getElementById('view-sales');
const viewCustomer = document.getElementById('view-customer');

document.getElementById('menu-owner')?.classList.add('hidden');
document.getElementById('menu-sales')?.classList.add('hidden');
document.getElementById('menu-customer')?.classList.add('hidden');
if(viewOwner) viewOwner.classList.add('hidden');
if(viewSales) viewSales.classList.add('hidden');
if(viewCustomer) viewCustomer.classList.add('hidden');

if (user.role === 'owner') {
  document.getElementById('menu-owner')?.classList.remove('hidden');
  if(viewOwner) viewOwner.classList.remove('hidden');
  if(typeof renderOwnerMargin === 'function') renderOwnerMargin();
  if(typeof renderOwnerSales === 'function') renderOwnerSales();
  if(typeof renderOwnerDiskon === 'function') renderOwnerDiskon();
  if(typeof renderActivityLog === 'function') renderActivityLog();
  if(typeof renderLaporanJualBeli === 'function') renderLaporanJualBeli();
} else if (user.role === 'sales') {
  document.getElementById('menu-sales')?.classList.remove('hidden');
  if(viewSales) viewSales.classList.remove('hidden');
  
  if (user.name === 'Sales 2') {
    document.getElementById('menu-sales-1')?.classList.add('hidden');
    document.getElementById('menu-sales-2')?.classList.remove('hidden');
    if(document.getElementById('sales1-view')) document.getElementById('sales1-view').classList.add('hidden');
    if(document.getElementById('sales2-katalog')) document.getElementById('sales2-katalog').classList.remove('hidden');
    
    if(typeof renderDokumenSales2 === 'function') renderDokumenSales2();
    if(typeof renderKatalogSales2 === 'function') renderKatalogSales2();
  } else {
    document.getElementById('menu-sales-1')?.classList.remove('hidden');
    document.getElementById('menu-sales-2')?.classList.add('hidden');
    if(document.getElementById('sales1-view')) document.getElementById('sales1-view').classList.remove('hidden');
    if(document.getElementById('sales2-katalog')) document.getElementById('sales2-katalog').classList.add('hidden');
    
    if(typeof renderLeads === 'function') renderLeads(user.name);
    if(typeof renderTestDrive === 'function') renderTestDrive();
    if(typeof renderBookings === 'function') renderBookings();
    if(typeof renderSalesChat === 'function') renderSalesChat();
  }
} else {
  document.getElementById('menu-customer')?.classList.remove('hidden');
  if(viewCustomer) viewCustomer.classList.remove('hidden');
  if(typeof loadCustomerData === 'function') loadCustomerData();
}

// ==========================================
// 2. LOGIKA DASHBOARD CUSTOMER
// ==========================================
function switchCustomerTab(tab) {
  const pesanan = document.getElementById('customer-pesanan');
  const favorit = document.getElementById('customer-favorit');
  if(!pesanan || !favorit) return;
  pesanan.classList.add('hidden'); favorit.classList.add('hidden');
  const btnPesanan = document.getElementById('tab-pesanan');
  const btnFavorit = document.getElementById('tab-favorit');
  if(btnPesanan) btnPesanan.className = "w-full text-left px-4 py-3 text-sm font-bold text-gray-500 rounded-xl hover:bg-gray-50 hover:text-brand transition flex items-center gap-3";
  if(btnFavorit) btnFavorit.className = "w-full text-left px-4 py-3 text-sm font-bold text-gray-500 rounded-xl hover:bg-gray-50 hover:text-brand transition flex items-center gap-3";
  if (tab === 'pesanan') {
    pesanan.classList.remove('hidden');
    if(btnPesanan) btnPesanan.className = "w-full text-left px-4 py-3 text-sm font-bold text-accent bg-blue-50 rounded-xl flex items-center gap-3 transition";
  } else {
    favorit.classList.remove('hidden');
    if(btnFavorit) btnFavorit.className = "w-full text-left px-4 py-3 text-sm font-bold text-accent bg-blue-50 rounded-xl flex items-center gap-3 transition";
  }
}

function loadCustomerData() {
  let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars;
  let favIds = JSON.parse(localStorage.getItem('favorites')) || [];
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];

  if(document.getElementById('totalPesanan')) document.getElementById('totalPesanan').innerText = bookings.filter(b => b.customer === user.name).length;
  if(document.getElementById('totalFavorit')) document.getElementById('totalFavorit').innerText = favIds.length;

  const pesananList = document.getElementById('pesananList');
  if (pesananList) {
    let myBookings = bookings.filter(b => b.customer === user.name);
    if (myBookings.length === 0) {
      pesananList.innerHTML = `<div class="text-center py-10 bg-white rounded-2xl border border-gray-100 text-gray-400 font-medium">Belum ada pesanan. Yuk cari mobil di katalog!</div>`;
    } else {
      pesananList.innerHTML = myBookings.slice().reverse().map((b, index) => {
        const carDetails = allCars.find(c => c.id === b.carId) || { brand: "Mobil", model: b.model, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200" };
        let statusColor = "bg-yellow-100 text-yellow-700"; let statusText = b.status || "Menunggu Pembayaran";
        if (statusText === "Menunggu Verifikasi") statusColor = "bg-blue-100 text-blue-700";
        if (statusText === "Terverifikasi") statusColor = "bg-green-100 text-green-700";
        
        let actionButton = "";
        if (statusText === "Menunggu Pembayaran") {
           actionButton = `<label class="px-4 py-2 bg-accent text-white font-bold text-xs rounded-lg hover:bg-blue-700 transition cursor-pointer block text-center mb-2">Upload Bukti Transfer<input type="file" class="hidden" accept="image/*" onchange="uploadBukti(event, ${b.id})"></label>`;
        } else if (b.buktiBayar) {
           actionButton = `<img src="${b.buktiBayar}" class="w-24 h-16 object-cover rounded-lg border border-gray-200 mb-2 mx-auto">`;
        }

        // LOGIKA TIMELINE
        let step1 = "text-accent border-accent font-bold";
        let step2 = "text-gray-300 border-gray-200";
        let step3 = "text-gray-300 border-gray-200";
        if (statusText === "Menunggu Verifikasi") { step2 = "text-accent border-accent font-bold"; }
        else if (statusText === "Terverifikasi") { step2 = "text-accent border-accent font-bold"; step3 = "text-green-500 border-green-500 font-bold"; }

        return `
          <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 items-center">
            <img src="${carDetails.img}" class="w-full md:w-40 h-28 object-cover rounded-xl">
            <div class="flex-1 w-full">
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pesanan #${1000 + index}</p>
              <h4 class="font-extrabold text-lg text-brand mb-1">${carDetails.brand} ${carDetails.model}</h4>
              <p class="text-sm text-gray-500 mb-4">Tanggal Booking: ${b.date}</p>
              
              <div class="flex items-center w-full max-w-sm mb-2">
                <div class="flex flex-col items-center flex-1 relative"><div class="w-6 h-6 rounded-full bg-white border-2 flex items-center justify-center z-10 ${step1}"><span class="text-[10px]">1</span></div><p class="text-[10px] mt-1 text-center whitespace-nowrap ${step1.split(' ')[0]}">Dipesan</p></div>
                <div class="w-full h-0.5 bg-gray-200 -mt-4"></div>
                <div class="flex flex-col items-center flex-1 relative"><div class="w-6 h-6 rounded-full bg-white border-2 flex items-center justify-center z-10 ${step2}"><span class="text-[10px]">2</span></div><p class="text-[10px] mt-1 text-center whitespace-nowrap ${step2.split(' ')[0]}">Verifikasi</p></div>
                <div class="w-full h-0.5 bg-gray-200 -mt-4"></div>
                <div class="flex flex-col items-center flex-1 relative"><div class="w-6 h-6 rounded-full bg-white border-2 flex items-center justify-center z-10 ${step3}"><span class="text-[10px]">3</span></div><p class="text-[10px] mt-1 text-center whitespace-nowrap ${step3.split(' ')[0]}">Selesai</p></div>
              </div>
            </div>
            <div class="text-right">${actionButton}<button onclick="batalkanPesanan(${b.id})" class="px-4 py-2 bg-red-50 text-red-600 font-bold text-xs rounded-lg hover:bg-red-100 transition w-full">Batalkan</button></div>
          </div>`;
      }).join('');
    }
  }

  const favGrid = document.getElementById('favoriteGrid');
  if (favGrid) {
    let favCars = allCars.filter(c => favIds.includes(c.id));
    if (favCars.length === 0) {
      favGrid.innerHTML = `<div class="col-span-full text-center py-10 bg-white rounded-2xl border border-gray-100 text-gray-400 font-medium">Belum ada mobil favorit.</div>`;
    } else {
      favGrid.innerHTML = favCars.map(car => `
        <div class="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
          <img src="${car.img}" class="w-full h-32 object-cover">
          <div class="p-5"><h4 class="font-extrabold text-brand">${car.brand} ${car.model}</h4><p class="text-accent font-black mb-3">${formatRupiah(car.price)}</p><a href="detail.html?id=${car.id}" class="block text-center w-full py-2 bg-gray-50 text-brand font-bold text-sm rounded-lg hover:bg-gray-100 transition">Lihat Detail</a></div>
        </div>`).join('');
    }
  }
}

function uploadBukti(event, bookingId) {
  const file = event.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    let index = bookings.findIndex(b => b.id === bookingId);
    if (index !== -1) { 
      bookings[index].buktiBayar = e.target.result; 
      bookings[index].status = "Menunggu Verifikasi"; 
      localStorage.setItem('bookings', JSON.stringify(bookings)); 
      showAlert("Berhasil", "Bukti transfer berhasil diupload!", "success"); 
      loadCustomerData(); 
    }
  }; reader.readAsDataURL(file);
}

function batalkanPesanan(bookingId) {
  showConfirm("Batalkan Pesanan", "Yakin ingin membatalkan pesanan ini?", function() {
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings = bookings.filter(b => b.id !== bookingId);
    localStorage.setItem('bookings', JSON.stringify(bookings)); 
    loadCustomerData();
    showAlert("Dibatalkan", "Pesanan berhasil dibatalkan.", "info");
  });
}

function editProfil() {
  let currentUser = JSON.parse(localStorage.getItem('user'));
  showPrompt("Edit Profil", "Masukkan Nama Baru:", currentUser.name, function(newName) {
    if (newName && newName.trim() !== "") {
      currentUser.name = newName.trim(); 
      localStorage.setItem('user', JSON.stringify(currentUser));
      document.getElementById('userNameSide').innerText = currentUser.name;
      document.getElementById('userInitial').innerText = currentUser.name.charAt(0);
      document.getElementById('welcomeText').innerText = `Halo, ${currentUser.name}!`;
      showAlert("Berhasil", "Profil berhasil diupdate!", "success"); 
      loadCustomerData();
    }
  });
}

// ==========================================
// 3. LOGIKA DASHBOARD OWNER
// ==========================================
function renderOwnerMargin() {
  const tbody = document.getElementById('marginTableBody'); if(!tbody) return;
  let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars;
  tbody.innerHTML = allCars.map(c => {
    const margin = c.price - c.hargaBeli;
    const statusColor = c.statusUnit === 'Ready' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
    return `<tr class="border-b text-sm hover:bg-gray-50"><td class="p-4"><b>${c.brand} ${c.model}</b><br><span class="text-xs text-gray-500">${c.year} · ${c.sales}</span></td><td class="p-4">Rp ${(c.hargaBeli/1000000)} jt</td><td class="p-4 font-bold">Rp ${(c.price/1000000)} jt</td><td class="p-4 text-emerald-600 font-bold">Rp ${(margin/1000000)} jt</td><td class="p-4"><span class="px-2 py-1 rounded text-xs font-bold ${statusColor}">${c.statusUnit}</span></td></tr>`;
  }).join('');
}

function renderOwnerSales() {
  const tbody = document.getElementById('ownerSalesBody'); if(!tbody) return;
  let allSales = users.filter(u => u.role === 'sales');
  tbody.innerHTML = allSales.map(s => `<tr class="border-b text-sm hover:bg-gray-50"><td class="p-4 font-bold">${s.name}</td><td class="p-4 text-gray-500">${s.email}</td><td class="p-4"><span class="px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700">Aktif</span></td><td class="p-4"><button onclick="showAlert('Info', 'Fitur nonaktifkan di backend real', 'info')" class="text-red-500 font-bold hover:underline text-xs">Nonaktifkan</button></td></tr>`).join('');
}

function renderOwnerDiskon() {
  const list = document.getElementById('ownerDiskonList'); if(!list) return;
  let requests = JSON.parse(localStorage.getItem('diskonRequests')) || [];
  let pendingRequests = requests.filter(r => r.status === "Pending");
  if (pendingRequests.length === 0) { list.innerHTML = `<p class="text-sm text-gray-500 italic">Belum ada pengajuan diskon.</p>`; return; }
  list.innerHTML = pendingRequests.map(r => `
    <div class="p-4 border border-gray-200 rounded-xl flex justify-between items-center bg-gray-50">
      <div><p class="font-bold text-brand">${r.model}</p><p class="text-sm text-gray-500">Oleh: ${r.salesName}</p><p class="text-sm font-bold text-red-500">Diskon: ${formatRupiah(r.nominal)}</p></div>
      <div class="flex gap-2"><button onclick="tolakDiskon(${r.id})" class="px-4 py-2 bg-red-100 text-red-600 font-bold text-xs rounded-lg hover:bg-red-200 transition">Tolak</button><button onclick="approveDiskon(${r.id}, ${r.carId}, ${r.nominal})" class="px-4 py-2 bg-green-500 text-white font-bold text-xs rounded-lg hover:bg-green-600 transition">Setujui</button></div>
    </div>`).join('');
}

function approveDiskon(requestId, carId, nominal) {
  let requests = JSON.parse(localStorage.getItem('diskonRequests')) || []; let reqIndex = requests.findIndex(r => r.id === requestId);
  if (reqIndex !== -1) {
    requests[reqIndex].status = "Approved"; localStorage.setItem('diskonRequests', JSON.stringify(requests));
    let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars; let carIndex = allCars.findIndex(c => c.id === carId);
    if (carIndex !== -1) { allCars[carIndex].price -= nominal; localStorage.setItem('kacongCars', JSON.stringify(allCars)); }
    showAlert("Diskon Disetujui", "Harga katalog telah diperbarui.", "success");
    renderOwnerDiskon(); 
    renderOwnerMargin(); 
  }
}

function tolakDiskon(requestId) {
  let requests = JSON.parse(localStorage.getItem('diskonRequests')) || []; let reqIndex = requests.findIndex(r => r.id === requestId);
  if (reqIndex !== -1) { requests[reqIndex].status = "Rejected"; localStorage.setItem('diskonRequests', JSON.stringify(requests)); showAlert("Ditolak", "Pengajuan diskon ditolak.", "info"); renderOwnerDiskon(); }
}

// ==========================================
// 4. LOGIKA DASHBOARD SALES 1
// ==========================================
function renderLeads(salesName) {
  const list = document.getElementById('leadsList'); if(!list) return;
  let allLeads = leads || []; let myLeads = allLeads.filter(l => l.sales === salesName);
  if(myLeads.length === 0) { list.innerHTML = `<p class="text-sm text-gray-500">Belum ada lead.</p>`; return; }
  
  list.innerHTML = myLeads.map(l => {
    let warnaStatus = l.status === "Deal" ? "bg-green-100 text-green-700" : (l.status === "Batal" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700");
    return `
    <div class="p-4 border rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 mb-3 gap-4">
      <div>
        <p class="font-bold text-slate-900">${l.namaCustomer} <span class="text-xs font-normal text-gray-500">· ${l.tipeLead}</span></p>
        <p class="text-sm text-gray-600 mb-1">${l.catatan}</p>
        <p class="text-xs text-blue-600 font-bold">${l.noHp} · ${l.date}</p>
      </div>
      <div class="flex flex-col items-end gap-2">
        <span class="inline-block px-3 py-1 ${warnaStatus} text-xs font-bold rounded-lg">${l.status}</span>
        <select onchange="ubahStatusLead(${l.id}, this.value)" class="text-xs border border-gray-200 rounded-lg p-1 outline-none">
          <option value="" disabled selected>Ubah Status...</option>
          <option value="Dihubungi">Dihubungi</option>
          <option value="Negosiasi">Negosiasi</option>
          <option value="Deal">Deal</option>
          <option value="Batal">Batal</option>
        </select>
      </div>
    </div>`;
  }).join('');
}

function ubahStatusLead(leadId, newStatus) {
  let customLeads = JSON.parse(localStorage.getItem('customLeads')) || leads;
  let index = customLeads.findIndex(l => l.id === leadId);
  if (index !== -1) {
    customLeads[index].status = newStatus;
    localStorage.setItem('customLeads', JSON.stringify(customLeads));
    showAlert("Berhasil", `Status prospek diubah menjadi: ${newStatus}`, "success");
    renderLeads(user.name);
    catatLog(`Mengubah status prospek ${customLeads[index].namaCustomer} menjadi ${newStatus}`, user.name);
  }
}

function renderBookings() {
  const list = document.getElementById('bookingList'); if(!list) return;
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  if(bookings.length === 0) { list.innerHTML = `<p class="text-sm text-gray-500">Belum ada booking masuk.</p>`; return; }
  list.innerHTML = bookings.map(b => {
    let btnAction = "";
    if (b.status === "Menunggu Verifikasi" && b.buktiBayar) { btnAction = `<button onclick="verifikasiPembayaran(${b.id})" class="mt-2 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-lg hover:bg-green-600 transition block w-full">Verifikasi Bayar</button>`; }
    else if (b.status === "Terverifikasi") { btnAction = `<button onclick="cetakInvoice(${b.id})" class="mt-2 px-3 py-1 bg-brand text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition block w-full">Cetak Invoice</button>`; }
    return `<div class="p-4 border border-gray-200 rounded-xl flex flex-col gap-2 bg-gray-50 mb-3"><div class="flex justify-between items-start"><div><p class="font-bold text-slate-900">${b.model}</p><p class="text-xs text-gray-500">Oleh: ${b.customer} (${b.date})</p><p class="text-xs font-bold text-accent mt-1">Status: ${b.status || "Menunggu Pembayaran"}</p></div>${b.buktiBayar ? `<img src="${b.buktiBayar}" class="w-16 h-12 object-cover rounded border border-gray-300 cursor-pointer" onclick="window.open('${b.buktiBayar}')">` : ''}</div>${btnAction}</div>`;
  }).join('');
}

function verifikasiPembayaran(bookingId) {
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  let index = bookings.findIndex(b => b.id === bookingId);
  if (index !== -1) { 
    bookings[index].status = "Terverifikasi"; 
    localStorage.setItem('bookings', JSON.stringify(bookings)); 
    showAlert("Berhasil", "Pembayaran berhasil diverifikasi!", "success"); 
    renderBookings(); 
  }
}

function cetakInvoice(bookingId) {
  let bookings = JSON.parse(localStorage.getItem('bookings')) || []; let booking = bookings.find(b => b.id === bookingId); if (!booking) return;
  let printWindow = window.open('', '_blank');
  printWindow.document.write(`<html><head><title>Invoice</title><style>body { font-family: sans-serif; padding: 40px; } .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; } .table { width: 100%; border-collapse: collapse; } .table th, .table td { border: 1px solid #ddd; padding: 12px; text-align: left; }</style></head><body><div class="header"><h1>KACONG GARAGE</h1></div><h2>INVOICE</h2><p><b>No:</b> INV-${booking.id}</p><p><b>Customer:</b> ${booking.customer}</p><table class="table"><thead><tr><th>Mobil</th><th>Status</th></tr></thead><tbody><tr><td>${booking.model}</td><td>LUNAS</td></tr></tbody></table></body></html>`);
  printWindow.document.close(); printWindow.focus(); setTimeout(() => { printWindow.print(); }, 500);
}

function renderTestDrive() {
  const list = document.getElementById('testDriveList'); if(!list) return;
  let testDrives = JSON.parse(localStorage.getItem('testDrives')) || [];
  if (testDrives.length === 0) { list.innerHTML = `<p class="text-sm text-gray-500 italic col-span-full">Belum ada jadwal test drive.</p>`; return; }
  list.innerHTML = testDrives.map((t, index) => `
    <div class="p-4 border border-gray-200 rounded-xl bg-gray-50 flex justify-between items-center">
      <div><p class="font-bold text-brand">${t.model}</p><p class="text-xs text-gray-500 mb-1">Oleh: ${t.customer}</p><p class="text-sm font-bold text-accent">${t.tanggal} · ${t.jam}</p></div>
      <div><span class="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-lg">${t.status}</span></div>
    </div>
  `).join('');
}

function renderSalesChat() {
  const list = document.getElementById('salesChatList'); if(!list) return;
  let chats = JSON.parse(localStorage.getItem('chats')) || [];
  let uniqueCarIds = [...new Set(chats.map(c => c.carId))];
  if(uniqueCarIds.length === 0) { list.innerHTML = `<p class="text-sm text-gray-500 italic">Belum ada pesan.</p>`; return; }
  list.innerHTML = uniqueCarIds.map(carId => {
    let lastChat = chats.filter(c => c.carId === carId).pop();
    let carName = "Mobil"; if(typeof cars !== 'undefined') { let found = cars.find(c => c.id === carId); if(found) carName = found.model; }
    let activeClass = activeSalesChatCarId === carId ? 'border-accent bg-blue-50' : 'border-gray-200 hover:bg-gray-50 bg-white';
    return `<div onclick="bukaChatSales(${carId})" class="p-4 border ${activeClass} rounded-xl cursor-pointer transition shadow-sm mb-2"><p class="text-xs font-bold text-brand mb-1 truncate">${carName}</p><p class="text-sm text-gray-600 truncate mb-3">"${lastChat.text}"</p><button onclick="event.stopPropagation(); ajukanDiskon(${carId}, '${carName}')" class="w-full py-2 bg-yellow-100 text-yellow-700 font-bold text-xs rounded-lg hover:bg-yellow-200 transition">Ajukan Diskon ke Owner</button></div>`;
  }).reverse().join('');
}

var activeSalesChatCarId = null;
function bukaChatSales(carId) {
  activeSalesChatCarId = carId; renderSalesChat(); 
  let carName = cars.find(c => c.id === carId)?.model || `Mobil ID: ${carId}`;
  document.getElementById('chatSalesHeader').innerText = `Chat: ${carName}`; renderBubbleChatSales();
}

function renderBubbleChatSales() {
  const box = document.getElementById('chatSalesBox'); if(!box) return;
  let chats = JSON.parse(localStorage.getItem('chats')) || []; let filtered = chats.filter(c => c.carId === activeSalesChatCarId);
  if(filtered.length === 0) { box.innerHTML = `<p class="text-xs text-center text-gray-400 mt-10">Belum ada pesan.</p>`; return; }
  box.innerHTML = filtered.map(c => `<div class="p-2.5 rounded-2xl text-sm max-w-[85%] ${c.sender === 'sales' ? 'bg-accent text-white self-end rounded-br-sm' : 'bg-white border border-gray-200 text-gray-800 self-start rounded-bl-sm shadow-sm'}">${c.text}</div>`).join('');
  box.scrollTop = box.scrollHeight;
}

function kirimChatSales() {
  const input = document.getElementById('salesChatInput'); if(!input.value.trim() || !activeSalesChatCarId) return;
  let chats = JSON.parse(localStorage.getItem('chats')) || [];
  chats.push({ carId: activeSalesChatCarId, sender: 'sales', text: input.value, date: new Date().toLocaleTimeString() });
  localStorage.setItem('chats', JSON.stringify(chats)); input.value = ''; renderBubbleChatSales();
}

function ajukanDiskon(carId, model) {
  showPrompt("Ajukan Diskon", `Masukkan nominal diskon untuk ${model} (Contoh: 5000000)`, "1000000", function(nominalStr) {
    if(!nominalStr) return;
    let nominal = parseInt(nominalStr);
    if (isNaN(nominal) || nominal <= 0) { showAlert("Gagal", "Nominal tidak valid! Masukkan angka.", "error"); return; }

    let currentUser = JSON.parse(localStorage.getItem('user'));
    let requests = JSON.parse(localStorage.getItem('diskonRequests')) || [];
    requests.push({ id: Date.now(), carId: carId, model: model, nominal: nominal, salesName: currentUser ? currentUser.name : "Sales", status: "Pending" });
    localStorage.setItem('diskonRequests', JSON.stringify(requests)); 
    showAlert("Berhasil", "Pengajuan diskon terkirim ke Owner!", "success");
  }, "number");
}

// ==========================================
// 5. LOGIKA DASHBOARD SALES 2
// ==========================================
function renderKatalogSales2() {
  const tbody = document.getElementById('katalogSales2Body'); if(!tbody) return;
  let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars;
  tbody.innerHTML = allCars.map(c => {
    let statusColor = c.statusUnit === 'Ready' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
    let btnAction = c.statusUnit === 'Ready' ? `<button onclick="updateStatusMobil(${c.id}, 'Terjual')" class="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded hover:bg-red-600 transition">Tandai Terjual</button>` : `<button onclick="updateStatusMobil(${c.id}, 'Ready')" class="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded hover:bg-green-600 transition">Kembalikan ke Ready</button>`;
    return `<tr class="border-b text-sm hover:bg-gray-50"><td class="p-4 font-bold">${c.brand} ${c.model}</td><td class="p-4">${formatRupiah(c.price)}</td><td class="p-4"><span class="px-2 py-1 rounded text-xs font-bold ${statusColor}">${c.statusUnit}</span></td><td class="p-4">${btnAction}</td></tr>`;
  }).join('');
}

function updateStatusMobil(id, newStatus) {
  let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars; let index = allCars.findIndex(c => c.id === id);
  if (index !== -1) { allCars[index].statusUnit = newStatus; localStorage.setItem('kacongCars', JSON.stringify(allCars)); showAlert("Berhasil", `Status diubah ke ${newStatus}!`, "success"); renderKatalogSales2(); }
}

function renderDokumenSales2() {
  const list = document.getElementById('dokumenList'); if(!list) return;
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  let myDocs = bookings.filter(b => b.status === "Terverifikasi" || b.status === "Menunggu Verifikasi");

  if(myDocs.length === 0) { 
    list.innerHTML = `<div class="col-span-full p-8 text-center border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50"><p class="text-sm font-medium text-gray-500">Belum ada dokumen antrian.</p></div>`; 
    return; 
  }
  
  list.innerHTML = myDocs.map(b => `
    <div class="p-5 border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-md transition group">
      <div class="flex justify-between items-start mb-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-100 text-accent rounded-full flex items-center justify-center font-bold text-lg">${b.customer.charAt(0)}</div>
          <div><p class="font-bold text-brand">${b.customer}</p><p class="text-xs text-gray-500">${b.model}</p></div>
        </div>
        <span class="px-2 py-1 bg-green-50 text-green-600 border border-green-200 text-[10px] font-bold rounded">Pembayaran OK</span>
      </div>
      <div class="space-y-2 mb-4">
        <div class="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-100">
          <div class="flex items-center gap-2 text-sm font-medium text-gray-700">File KTP</div>
          <button onclick="showAlert('Info', 'Membuka preview KTP...', 'info')" class="text-xs font-bold text-accent hover:underline">Lihat</button>
        </div>
        <div class="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-100">
          <div class="flex items-center gap-2 text-sm font-medium text-gray-700">Slip Gaji</div>
          <button onclick="showAlert('Info', 'Membuka preview Slip Gaji...', 'info')" class="text-xs font-bold text-accent hover:underline">Lihat</button>
        </div>
      </div>
      <button onclick="showAlert('Berhasil', 'Semua dokumen ${b.customer} telah diverifikasi!', 'success')" class="w-full py-2 bg-brand text-white font-bold text-xs rounded-xl hover:bg-gray-800 transition shadow-md shadow-gray-300">Verifikasi Semua Dokumen</button>
    </div>
  `).join('');
}

// ==========================================
// 6. FITUR TAMBAHAN (PDF, LOG, LAPORAN, DLL)
// ==========================================
function exportLaporanPDF() {
  let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars;
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  let printWindow = window.open('', '_blank');
  
  let tableRows = allCars.map(c => {
    const margin = c.price - c.hargaBeli;
    return `<tr><td>${c.brand} ${c.model}</td><td>${c.year}</td><td>Rp ${(c.hargaBeli/1000000)} Jt</td><td>Rp ${(c.price/1000000)} Jt</td><td style="color: green; font-weight: bold;">Rp ${(margin/1000000)} Jt</td><td>${c.statusUnit}</td></tr>`;
  }).join('');

  printWindow.document.write(`<html><head><title>Laporan Keuangan</title><style>body { font-family: sans-serif; padding: 40px; color: #333; } .header { text-align: center; border-bottom: 2px solid #0F172A; padding-bottom: 20px; margin-bottom: 30px; } .table { width: 100%; border-collapse: collapse; font-size: 14px; } .table th, .table td { border: 1px solid #ddd; padding: 10px; text-align: left; } .table th { background: #f8fafc; }</style></head><body><div class="header"><h1>KACONG GARAGE</h1><p>Laporan Stok, Margin, dan Keuangan</p></div><div class="details"><p><strong>Tanggal Cetak:</strong> ${new Date().toLocaleDateString('id-ID')}</p><p><strong>Total Unit:</strong> ${allCars.length} Unit</p><p><strong>Total Booking:</strong> ${bookings.length} Transaksi</p></div><table class="table"><thead><tr><th>Mobil</th><th>Tahun</th><th>Harga Beli</th><th>Harga Jual</th><th>Margin</th><th>Status</th></tr></thead><tbody>${tableRows}</tbody></table></body></html>`);
  printWindow.document.close(); printWindow.focus(); setTimeout(() => { printWindow.print(); }, 500);
}

function catatLog(aksi, userRole) {
  let logs = JSON.parse(localStorage.getItem('activityLogs')) || [];
  logs.unshift({ waktu: new Date().toLocaleString('id-ID'), aksi: aksi, user: userRole });
  localStorage.setItem('activityLogs', JSON.stringify(logs.slice(0, 10))); 
}

function renderActivityLog() {
  const list = document.getElementById('activityLogList'); if(!list) return;
  let logs = JSON.parse(localStorage.getItem('activityLogs')) || [];
  if(logs.length === 0) { list.innerHTML = `<p class="text-sm text-gray-500 italic">Belum ada aktivitas.</p>`; return; }
  list.innerHTML = logs.map(l => `<div class="p-3 border-l-4 border-accent bg-blue-50/50 rounded-r-xl"><p class="text-xs text-gray-500 mb-1">${l.waktu} · <span class="font-bold">${l.user}</span></p><p class="text-sm font-medium text-brand">${l.aksi}</p></div>`).join('');
}

function renderLaporanJualBeli() {
  let salesData = JSON.parse(localStorage.getItem('dummySalesData')) || [];
  let merekCount = {};
  salesData.forEach(d => { merekCount[d.merek] = (merekCount[d.merek] || 0) + d.qty; });
  let merekTerlaris = Object.keys(merekCount).reduce((a, b) => merekCount[a] > merekCount[b] ? a : b);
  
  let htmlMobil = `<div class="p-4 bg-blue-50 border border-blue-100 rounded-xl mb-4"><p class="text-xs text-gray-500 font-bold uppercase tracking-wider">Merek Terlaris (1 Tahun Terakhir)</p><p class="text-2xl font-black text-accent">${merekTerlaris} <span class="text-sm font-medium text-brand">(${merekCount[merekTerlaris]} Unit)</span></p></div><p class="text-sm font-bold text-brand mb-2">Top Penjualan 3 Bulan Terakhir:</p>`;
  let sortedSales = salesData.slice().sort((a, b) => b.qty - a.qty).slice(0, 3);
  sortedSales.forEach(s => { htmlMobil += `<div class="flex justify-between items-center border-b border-gray-100 py-2"><div><p class="font-bold text-sm text-brand">${s.mobil}</p><p class="text-xs text-gray-500">Bulan: ${s.bulan}</p></div><span class="px-3 py-1 bg-green-100 text-green-700 font-bold text-xs rounded-lg">${s.qty} Terjual</span></div>`; });
  document.getElementById('laporanPenjualanMobil').innerHTML = htmlMobil;

  let salesPerf = {};
  salesData.forEach(d => { if(!salesPerf[d.sales]) salesPerf[d.sales] = { qty: 0, review: 0, presensi: 0 }; salesPerf[d.sales].qty += d.qty; salesPerf[d.sales].review += d.reviewPositif; salesPerf[d.sales].presensi = Math.max(salesPerf[d.sales].presensi, d.presensi); });
  let marketingArray = [];
  for (let name in salesPerf) { let p = salesPerf[name]; let skor = (p.qty * 10) + (p.review * 2) + (p.presensi / 10); marketingArray.push({ name, ...p, skor }); }
  marketingArray.sort((a, b) => b.skor - a.skor);
  let topMarketing = marketingArray[0];

  let htmlMarketing = `<div class="p-4 bg-yellow-50 border border-yellow-200 rounded-xl mb-4"><p class="text-xs text-gray-500 font-bold uppercase tracking-wider">🏆 Marketing Terbaik (1 Tahun)</p><p class="text-xl font-black text-yellow-600">${topMarketing.name}</p><p class="text-sm font-bold text-brand mb-3">Total Skor: ${Math.round(topMarketing.skor)}</p><p class="text-xs font-bold text-gray-500 mb-2">Indikator:</p><ul class="text-sm space-y-1 mb-4"><li class="flex justify-between border-b pb-1"><span>Penjualan</span> <span class="font-bold">${topMarketing.qty} Unit</span></li><li class="flex justify-between border-b pb-1"><span>Review</span> <span class="font-bold">${topMarketing.review} Ulasan</span></li><li class="flex justify-between border-b pb-1"><span>Presensi</span> <span class="font-bold">${topMarketing.presensi}%</span></li></ul><button onclick="showAlert('Reward', 'Bonus Umroh / Insentif Rp 10.000.000', 'success')" class="w-full py-2 bg-yellow-500 text-white font-bold text-xs rounded-lg hover:bg-yellow-600 transition">Lihat Detail Reward</button></div>`;
  document.getElementById('laporanMarketing').innerHTML = htmlMarketing;
}

function switchOwnerTab(tab) {
  const btnDash = document.getElementById('tab-owner-dashboard');
  const btnLap = document.getElementById('tab-owner-laporan');
  const ringkasan = document.getElementById('owner-ringkasan');
  if (tab === 'dashboard') {
    if(btnDash) btnDash.className = "w-full text-left block px-4 py-3 text-sm font-bold text-accent bg-blue-50 rounded-xl transition";
    if(btnLap) btnLap.className = "w-full text-left block px-4 py-3 text-sm font-bold text-gray-500 rounded-xl hover:bg-gray-50 transition";
    if(ringkasan) ringkasan.classList.remove('hidden');
    document.getElementById('view-owner').scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    if(btnLap) btnLap.className = "w-full text-left block px-4 py-3 text-sm font-bold text-accent bg-blue-50 rounded-xl transition";
    if(btnDash) btnDash.className = "w-full text-left block px-4 py-3 text-sm font-bold text-gray-500 rounded-xl hover:bg-gray-50 transition";
    if(ringkasan) ringkasan.classList.add('hidden');
    const laporanSection = document.querySelector('#view-owner .bg-white.rounded-2xl.shadow-sm'); 
    if(laporanSection) { laporanSection.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
}

// Modal Tambah Mobil Sales 2
function bukaFormTambahMobil() {
  const modal = document.getElementById('modalTambahMobil');
  if(modal) { modal.classList.remove('hidden'); modal.classList.add('flex'); }
}

function tutupModalMobil() {
  const modal = document.getElementById('modalTambahMobil');
  if(modal) {
    modal.classList.add('hidden'); modal.classList.remove('flex');
    document.getElementById('formTambahMobil').reset();
  }
}

function simpanMobilBaru(e) {
  e.preventDefault();
  let brand = document.getElementById('inputMerek').value;
  let model = document.getElementById('inputModel').value;
  let price = parseInt(document.getElementById('inputHarga').value);
  let year = parseInt(document.getElementById('inputTahun').value);
  let fileInput = document.getElementById('inputFoto').files[0];
  let allCars = JSON.parse(localStorage.getItem('kacongCars')) || cars;
  let newId = allCars.length > 0 ? Math.max(...allCars.map(c => c.id)) + 1 : 1;

  if (fileInput) {
    let reader = new FileReader();
    reader.onload = function(event) {
      let base64Image = event.target.result;
      let newCar = { id: newId, brand: brand, model: model, type: "SUV", year: year, price: price, hargaBeli: price - 10000000, km: 0, trans: "Automatic", fuel: "Bensin", location: "Jakarta", img: base64Image, verified: true, status: 'approved', statusUnit: 'Ready', sales: 'Sales 2' };
      allCars.push(newCar); localStorage.setItem('kacongCars', JSON.stringify(allCars));
      tutupModalMobil(); renderKatalogSales2();
      showAlert("Berhasil", `Mobil ${brand} ${model} ditambahkan beserta fotonya!`, "success");
    };
    reader.readAsDataURL(fileInput);
  } else {
    let newCar = { id: newId, brand: brand, model: model, type: "SUV", year: year, price: price, hargaBeli: price - 10000000, km: 0, trans: "Automatic", fuel: "Bensin", location: "Jakarta", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80", verified: true, status: 'approved', statusUnit: 'Ready', sales: 'Sales 2' };
    allCars.push(newCar); localStorage.setItem('kacongCars', JSON.stringify(allCars));
    tutupModalMobil(); renderKatalogSales2();
    showAlert("Berhasil", `Mobil ${brand} ${model} ditambahkan (Gambar Default)!`, "success");
  }
}