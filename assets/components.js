function renderSidebar(activePage) {
  const navItems = [
    { href: 'dashboard.html',  icon: 'bi-speedometer2',  label: 'Dashboard'   },
    { href: 'pasien.html',     icon: 'bi-people-fill',   label: 'Data Pasien' },
    { href: 'ar.html',         icon: 'bi-receipt-cutoff',label: 'Data AR'     },
    { href: 'closing-ar.html', icon: 'bi-journal-check', label: 'Closing AR'  },
    { href: 'profile.html',    icon: 'bi-person-circle', label: 'Profil'      },
    { href: 'settings.html',   icon: 'bi-gear-fill',     label: 'Pengaturan'  },
  ];

  const links = navItems.map(n => `
    <div class="sidebar-nav">
      <a href="${n.href}" class="${activePage === n.href ? 'active' : ''}">
        <i class="bi ${n.icon}"></i>
        <span class="nav-label">${n.label}</span>
      </a>
    </div>`).join('');

  return `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-brand">
      <img src="./assets/img/ihc.png" alt="IHC Logo"/>
      <div class="brand-text">
        <strong>RS Krakatau Medika</strong>
        <span>Rawat Jalan IHC</span>
      </div>
    </div>

    <div class="sidebar-section">Menu Utama</div>
    ${links}

    <div class="sidebar-footer">
      <div class="sidebar-nav">
        <a href="logout.html" style="color:#EF9A9A !important;" onmouseover="this.style.background='rgba(239,68,68,0.12)'" onmouseout="this.style.background='transparent'">
          <i class="bi bi-box-arrow-right"></i>
          <span class="nav-label">Keluar Sistem</span>
        </a>
      </div>
    </div>
  </aside>`;
}

function renderTopbar(pageTitle) {
  return `
  <nav class="topbar">
    <button onclick="toggleSidebar()" style="background:none;border:none;cursor:pointer;padding:4px;margin-right:4px;border-radius:8px;display:grid;place-items:center;width:36px;height:36px;transition:all .2s;" onmouseover="this.style.background='var(--ihc-blue-light)'" onmouseout="this.style.background='none'">
      <i class="bi bi-list" style="font-size:20px;color:var(--text-muted);"></i>
    </button>
    <div class="topbar-title">${pageTitle}</div>
    <div style="display:flex;align-items:center;gap:8px;">
      <div class="topbar-btn" title="Notifikasi">
        <i class="bi bi-bell"></i>
        <span class="notif-badge"></span>
      </div>
      <div class="topbar-btn" title="Bantuan"><i class="bi bi-question-circle"></i></div>
      <a href="profile.html" class="user-chip">
        <div class="avatar">AD</div>
        <div>
          <div class="user-name">Admin IHC</div>
          <div class="user-role">Keuangan</div>
        </div>
        <i class="bi bi-chevron-down" style="font-size:10px;color:var(--text-muted);margin-left:2px;"></i>
      </a>
    </div>
  </nav>`;
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}
function renderNotificationSettings() {
  return NOTIFICATION_SETTINGS.map(item => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;background:var(--body-bg);border-radius:9px;border:1px solid var(--border);">
      <div>
        <div style="font-weight:600;font-size:13.5px;color:var(--text-main);">
          ${item.title}
        </div>
        <div style="font-size:12px;color:var(--text-muted);">
          ${item.desc}
        </div>
      </div>

      <label style="position:relative;width:44px;height:24px;flex-shrink:0;">
        <input
          type="checkbox"
          ${item.checked ? 'checked' : ''}
          onchange="toggleSwitch(this)"
          style="opacity:0;width:0;height:0;"
        />

        <span
          class="toggle-track"
          style="
            position:absolute;
            inset:0;
            border-radius:99px;
            background:${item.checked ? 'var(--ihc-green)' : '#CBD5E1'};
            cursor:pointer;
            transition:all .2s;
          "
        >
          <span
            style="
              position:absolute;
              width:18px;
              height:18px;
              border-radius:50%;
              background:#fff;
              top:3px;
              left:${item.checked ? '23px' : '3px'};
              transition:left .2s;
            "
          ></span>
        </span>
      </label>
    </div>
  `).join('');
}