/**
 * LOMBOK IDJO - Interactive Demo Navigator Widget
 * Floating toolbar for management presentation & stakeholder testing
 */

(function () {
  'use strict';

  function initDemoSwitcher() {
    // Avoid double injection
    if (document.getElementById('lombok-demo-switcher')) return;

    const switcherContainer = document.createElement('div');
    switcherContainer.id = 'lombok-demo-switcher';
    switcherContainer.className = 'fixed bottom-4 right-4 z-50 font-sans select-none text-xs print:hidden';

    switcherContainer.innerHTML = `
      <!-- Collapsed Toggle Button -->
      <button id="demo-switcher-toggle" class="bg-[#245a27] text-white px-3.5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 border-2 border-[#bbf7d0] hover:scale-105 transition-all duration-200 cursor-pointer">
        <span class="w-2.5 h-2.5 rounded-full bg-[#86efac] animate-ping"></span>
        <span class="font-bold text-xs">Demo Flow Simulator</span>
        <span class="material-symbols-outlined text-[18px]" id="demo-toggle-icon">tune</span>
      </button>

      <!-- Expanded Popup Menu -->
      <div id="demo-switcher-menu" class="hidden absolute bottom-14 right-0 w-80 bg-[#162f18] text-white rounded-3xl p-4 shadow-2xl border border-[#2f7033] animate-fadeIn space-y-3">
        
        <div class="flex items-center justify-between pb-2 border-b border-[#245a27]">
          <div>
            <h4 class="font-serif font-bold text-sm text-[#dcfce7]">Lombok Idjo Prototype</h4>
            <span class="text-[10px] text-gray-300">Pilih skenario alur untuk demo management</span>
          </div>
          <button id="demo-switcher-close" class="p-1 text-gray-400 hover:text-white"><span class="material-symbols-outlined text-[18px]">close</span></button>
        </div>

        <!-- Section 1: Customer Flows -->
        <div class="space-y-1.5">
          <span class="text-[10px] font-bold text-[#86efac] uppercase tracking-wider block">Flow Customer:</span>
          
          <a href="order.html?meja=03" class="flex items-center justify-between p-2 rounded-xl bg-[#245a27]/60 hover:bg-[#245a27] text-white transition-colors">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px] text-[#86efac]">qr_code_scanner</span>
              <span>1. Scan QR Order (Meja 03)</span>
            </div>
            <span class="text-[10px] bg-[#2f7033] px-2 py-0.5 rounded font-bold">Demo Utama</span>
          </a>

          <a href="reservasi.html" class="flex items-center justify-between p-2 rounded-xl bg-[#245a27]/60 hover:bg-[#245a27] text-white transition-colors">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px] text-[#ffdbd0]">calendar_month</span>
              <span>2. Reservasi Kalender</span>
            </div>
            <span class="text-[10px] bg-[#85532a] px-2 py-0.5 rounded font-bold">Interaktif</span>
          </a>

          <a href="menu.html" class="flex items-center justify-between p-2 rounded-xl bg-[#245a27]/60 hover:bg-[#245a27] text-white transition-colors">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px] text-gray-300">restaurant_menu</span>
              <span>3. Daftar Menu Digital</span>
            </div>
          </a>
        </div>

        <!-- Section 2: Management & Kitchen Flows -->
        <div class="space-y-1.5 pt-2 border-t border-[#245a27]">
          <span class="text-[10px] font-bold text-[#e7bdb1] uppercase tracking-wider block">Flow Internal / POS:</span>
          
          <a href="admin.html" class="flex items-center justify-between p-2 rounded-xl bg-[#85532a]/40 hover:bg-[#85532a] text-white transition-colors">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px] text-[#ffdbd0]">point_of_sale</span>
              <span>4. Kasir & Order Masuk POS</span>
            </div>
            <span class="text-[10px] bg-[#a06737] px-2 py-0.5 rounded font-bold">Live Feed</span>
          </a>

          <a href="admin.html" class="flex items-center justify-between p-2 rounded-xl bg-[#85532a]/40 hover:bg-[#85532a] text-white transition-colors">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px] text-[#86efac]">event_seat</span>
              <span>5. Dashboard Reservasi Tamu</span>
            </div>
          </a>

          <a href="admin.html" class="flex items-center justify-between p-2 rounded-xl bg-[#85532a]/40 hover:bg-[#85532a] text-white transition-colors">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px] text-gray-300">qr_code_2</span>
              <span>6. Table & QR Generator</span>
            </div>
          </a>
        </div>

        <!-- Section 3: Reset Demo Data -->
        <div class="pt-2 border-t border-[#245a27] flex items-center justify-between text-[11px]">
          <span class="text-gray-400">Status Data: Local Real-time</span>
          <button id="btn-demo-quick-reset" class="text-red-300 hover:text-red-100 font-bold underline cursor-pointer">
            Reset Data Demo
          </button>
        </div>

      </div>
    `;

    document.body.appendChild(switcherContainer);

    // Toggle menu
    const toggleBtn = document.getElementById('demo-switcher-toggle');
    const menuBox = document.getElementById('demo-switcher-menu');
    const closeBtn = document.getElementById('demo-switcher-close');
    const resetBtn = document.getElementById('btn-demo-quick-reset');

    if (toggleBtn && menuBox) {
      toggleBtn.addEventListener('click', () => {
        menuBox.classList.toggle('hidden');
      });
    }

    if (closeBtn && menuBox) {
      closeBtn.addEventListener('click', () => {
        menuBox.classList.add('hidden');
      });
    }

    if (resetBtn && window.LombokStore) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Reset ulang data demo pesanan dan reservasi?')) {
          window.LombokStore.resetAllDataToDefault();
          alert('Data demo telah di-reset ke nilai default!');
          window.location.reload();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDemoSwitcher);
  } else {
    initDemoSwitcher();
  }
})();
