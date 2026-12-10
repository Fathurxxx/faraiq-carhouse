<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Login | FARAIQ CARHOUSE</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script>tailwind.config = { theme: { extend: { fontFamily: { sans: ['Plus Jakarta Sans', 'sans-serif'] }, colors: { brand: '#0F172A', accent: '#2563EB' } } } }</script>
</head>
<body class="bg-gray-100 flex items-center justify-center min-h-screen font-sans">
  <div class="bg-white p-8 md:p-10 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
    <div class="text-center mb-8">
      <div class="w-12 h-12 bg-accent text-white rounded-xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">F</div>
      <h1 class="text-2xl font-extrabold text-brand">Faraiq Carhouse</h1>
      <p class="text-gray-500 text-sm mt-1">Silakan masuk ke akun Anda</p>
    </div>
    
    <form id="loginForm" class="space-y-4">
      <div><label class="block text-xs font-bold text-gray-500 mb-2">Email</label><input type="email" id="email" required class="w-full px-4 py-3.5 bg-gray-50 border rounded-xl outline-none"></div>
      <div><label class="block text-xs font-bold text-gray-500 mb-2">Password</label><input type="password" id="password" required class="w-full px-4 py-3.5 bg-gray-50 border rounded-xl outline-none"></div>
      <div class="flex justify-between items-center text-sm">
        <label class="flex items-center gap-2 text-gray-500"><input type="checkbox"> Ingat saya</label>
        <a href="#" onclick="alert('Fitur Lupa Password akan dikirim ke email [ISI EMAIL]')" class="text-accent font-bold">Lupa Password?</a>
      </div>
      <button type="submit" class="w-full py-3.5 bg-accent text-white font-bold rounded-xl hover:bg-blue-700 transition">Masuk</button>
    </form>

    <div class="mt-8 border-t pt-6">
      <p class="text-xs font-bold text-center text-gray-400 mb-4">AKUN DEMO (Klik Auto-fill)</p>
      <div class="grid grid-cols-2 gap-2 text-xs">
        <button onclick="fillLogin('owner@faraiq.com')" class="bg-gray-50 p-2.5 rounded border hover:bg-gray-100 font-bold">👑 Owner</button>
        <button onclick="fillLogin('sales1@faraiq.com')" class="bg-gray-50 p-2.5 rounded border hover:bg-gray-100 font-bold">💼 Sales 1</button>
        <button onclick="fillLogin('sales2@faraiq.com')" class="bg-gray-50 p-2.5 rounded border hover:bg-gray-100 font-bold">📦 Sales 2</button>
        <button onclick="fillLogin('customer@faraiq.com')" class="bg-gray-50 p-2.5 rounded border hover:bg-gray-100 font-bold">🛒 Customer</button>
      </div>
      <p class="text-xs text-center text-gray-400 mt-4">Password: <b>123</b></p>
    </div>
  </div>

  <script src="js/data.js"></script>
  <script>
    function fillLogin(email) { document.getElementById('email').value = email; document.getElementById('password').value = "123"; }

    document.getElementById('loginForm').addEventListener('submit', function(e) {
      e.preventDefault();
      
      // RATE LIMITING (Batasi 3x percobaan)
      let attempts = parseInt(localStorage.getItem('loginAttempts')) || 0;
      if (attempts >= 3) {
        alert('Terlalu banyak percobaan gagal. Coba lagi nanti.');
        return;
      }

      const email = document.getElementById('email').value;
      const pass = document.getElementById('password').value;
      const users = JSON.parse(localStorage.getItem('faraiq_users'));
      const user = users.find(u => u.email === email && u.pass === pass);

      if (user) {
        localStorage.setItem('faraiq_session', JSON.stringify(user));
        localStorage.setItem('loginAttempts', 0); // Reset limit
        window.location.href = 'dashboard.html';
      } else {
        localStorage.setItem('loginAttempts', attempts + 1);
        alert(`Email/Password salah! Sisa percobaan: ${2 - attempts}`);
      }
    });
  </script>
</body>
</html>