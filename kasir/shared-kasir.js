
function requireKasir() {
    let user = null;

    try {
        user = JSON.parse(localStorage.getItem('donutify_session') || 'null');
    } catch (e) {}

    if (!user) {
        location.replace('../login.html');
        return null;
    }

    if (user.role !== 'kasir') {
        location.replace('../admin/dashboard.html');
        return null;
    }

    return user;
}

function kasirShell(active, title, subtitle = 'Kelola transaksi Donutify dengan mudah.') {
    const user = requireKasir();
    if (!user) return;

    const initial = (user.name || 'K').charAt(0).toUpperCase();

    document.getElementById('app').innerHTML = `
        <aside class="sidebar">
            <div class="brand">
                <img src="../assets/images/logo/logo.png" alt="Donutify">
                <b>Donutify</b>
            </div>

            <nav>
                <div class="nav-group">
                    <div class="nav-label">MENU UTAMA</div>
                    <a class="nav-link ${active === 'dashboard' ? 'active' : ''}" href="dashboard.html">
                        <i data-lucide="layout-dashboard"></i>
                        <span>Dashboard</span>
                    </a>
                </div>

                <div class="nav-group">
                    <div class="nav-label">TRANSAKSI</div>
                    <a class="nav-link ${active === 'riwayat' ? 'active' : ''}" href="riwayat.html">
                        <i data-lucide="history"></i>
                        <span>Riwayat Transaksi</span>
                    </a>

                    <a class="nav-link ${active === 'transaksi' ? 'active' : ''}" href="transaksi.html">
                        <i data-lucide="shopping-cart"></i>
                        <span>Transaksi</span>
                    </a>
                </div>
            </nav>

            <div class="side-user">
                <span class="avatar">${initial}</span>
                <div>
                    <b>${user.name || 'Kasir'}</b>
                    <small>Kasir</small>
                </div>
                <button class="icon-btn" onclick="logoutKasir()" title="Keluar">
                    <i data-lucide="log-out"></i>
                </button>
            </div>
        </aside>

        <main class="main">
            <header class="topbar">
                <div>
                    <b>${title}</b>
                    <small>${subtitle}</small>
                </div>

                <div class="top-actions">
                    <span>${new Date().toLocaleDateString('id-ID', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    })}</span>

                    <span class="avatar">${initial}</span>

                    <div class="user-label">
                        <b>${user.name || 'Kasir'}</b>
                        <small>Kasir</small>
                    </div>

                    <button class="icon-btn" onclick="logoutKasir()" title="Keluar">
                        <i data-lucide="log-out"></i>
                    </button>
                </div>
            </header>

            <section class="content" id="page"></section>
        </main>
    `;

    if (window.lucide) {
        lucide.createIcons();
    }
}

function logoutKasir() {
    localStorage.removeItem('donutify_session');
    location.href = '../login.html';
}
