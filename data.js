// ==========================================
// DATA MOBIL DUMMY (15 UNIT)
// ==========================================
const cars = [
  { id: 1, brand: "Toyota", model: "Avanza 1.3 G MT", type: "MPV", year: 2021, price: 165000000, hargaBeli: 154000000, km: 12000, trans: "Manual", fuel: "Bensin", location: "Jakarta", img: "image/mobil1.jpg", verified: true, statusUnit: 'Ready' },
  { id: 2, brand: "Honda", model: "Brio RS CVT", type: "Hatchback", year: 2022, price: 178000000, hargaBeli: 166000000, km: 30000, trans: "Automatic", fuel: "Bensin", location: "Bandung", img: "image/mobil2.jpg", verified: true, statusUnit: 'Ready' },
  { id: 3, brand: "Mitsubishi", model: "Pajero Sport Dakar", type: "SUV", year: 2020, price: 385000000, hargaBeli: 368000000, km: 58000, trans: "Automatic", fuel: "Diesel", location: "Surabaya", img: "image/mobil3.jpg", verified: true, statusUnit: 'Ready' },
  { id: 4, brand: "Suzuki", model: "Ertiga GX", type: "MPV", year: 2021, price: 195000000, hargaBeli: 180000000, km: 25000, trans: "Manual", fuel: "Bensin", location: "Jakarta", img: "image/mobil4.jpg", verified: true, statusUnit: 'Ready' },
  { id: 5, brand: "Honda", model: "CR-V 1.5 Turbo", type: "SUV", year: 2019, price: 318000000, hargaBeli: 296000000, km: 57000, trans: "Automatic", fuel: "Bensin", location: "Jakarta", img: "image/mobil5.jpg", verified: true, statusUnit: 'Ready' },
  { id: 6, brand: "Toyota", model: "Fortuner 2.4 VRZ", type: "SUV", year: 2020, price: 395000000, hargaBeli: 368000000, km: 62000, trans: "Automatic", fuel: "Diesel", location: "Jakarta", img: "image/mobil6.jpg", verified: true, statusUnit: 'Ready' },
  { id: 7, brand: "Daihatsu", model: "Terios R Deluxe", type: "SUV", year: 2022, price: 205000000, hargaBeli: 190000000, km: 15000, trans: "Manual", fuel: "Bensin", location: "Bandung", img: "image/mobil7.jpg", verified: true, statusUnit: 'Ready' },
  { id: 8, brand: "Mazda", model: "CX-5 Elite", type: "SUV", year: 2019, price: 295000000, hargaBeli: 272000000, km: 48000, trans: "Automatic", fuel: "Bensin", location: "Jakarta", img: "image/mobil8.jpg", verified: true, statusUnit: 'Ready' },
  { id: 9, brand: "Toyota", model: "Innova Zenix Q", type: "MPV", year: 2023, price: 460000000, hargaBeli: 436000000, km: 12000, trans: "Automatic", fuel: "Hybrid", location: "Jakarta", img: "image/mobil9.jpg", verified: true, statusUnit: 'Ready' },
  { id: 10, brand: "Honda", model: "Civic 1.5 Turbo", type: "Sedan", year: 2018, price: 285000000, hargaBeli: 266000000, km: 66000, trans: "Automatic", fuel: "Bensin", location: "Surabaya", img: "image/mobil10.jpg", verified: true, statusUnit: 'Ready' },
  { id: 11, brand: "Toyota", model: "Hilux 2.4 G", type: "Pickup", year: 2021, price: 410000000, hargaBeli: 386000000, km: 40000, trans: "Manual", fuel: "Diesel", location: "Jakarta", img: "image/mobil11.jpg", verified: true, statusUnit: 'Ready' },
  { id: 12, brand: "Suzuki", model: "Jazz RS CVT", type: "Hatchback", year: 2017, price: 155000000, hargaBeli: 144000000, km: 72000, trans: "Automatic", fuel: "Bensin", location: "Bandung", img: "image/mobil12.jpg", verified: true, statusUnit: 'Ready' },
  { id: 13, brand: "Daihatsu", model: "Xenia R DLX", type: "MPV", year: 2021, price: 185000000, hargaBeli: 170000000, km: 28000, trans: "Manual", fuel: "Bensin", location: "Semarang", img: "image/mobil13.jpg", verified: true, statusUnit: 'Ready' },
  { id: 14, brand: "Nissan", model: "Livina VL", type: "MPV", year: 2020, price: 190000000, hargaBeli: 175000000, km: 35000, trans: "Automatic", fuel: "Bensin", location: "Yogyakarta", img: "image/mobil14.jpg", verified: true, statusUnit: 'Ready' },
  { id: 15, brand: "Wuling", model: "Cortez LUX", type: "MPV", year: 2022, price: 210000000, hargaBeli: 195000000, km: 18000, trans: "Automatic", fuel: "Bensin", location: "Jakarta", img: "image/mobil15.jpg", verified: true, statusUnit: 'Ready' }
];

// Helper Rupiah
const formatRupiah = (num) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(num);

// Inisialisasi Database
if (!localStorage.getItem('kacongCars')) {
  localStorage.setItem('kacongCars', JSON.stringify(cars));
}

// Auth Guard
function checkAuth(requiredRole) {
  const session = JSON.parse(localStorage.getItem('faraiq_session'));
  if (!session) { window.location.href = 'login.html'; return null; }
  if (requiredRole && session.role !== requiredRole) {
    alert('Akses Ditolak: Anda tidak punya izin ke halaman ini.');
    window.location.href = 'index.html';
    return null;
  }
  return session;
}