
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

// Memuat tema yang tersimpan
const savedTheme = localStorage.getItem('donutify-theme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

// Ikon SVG putih untuk mode terang dan gelap
function updateThemeIcon() {
    if (!themeToggle) return;

    const isDark = document.body.classList.contains('dark-mode');

    if (isDark) {
        // Matahari putih saat mode gelap
        themeToggle.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="22" height="22" viewBox="0 0 24 24"
                fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round"
                stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2"/>
                <path d="M12 20v2"/>
                <path d="m4.93 4.93 1.42 1.42"/>
                <path d="m17.65 17.65 1.42 1.42"/>
                <path d="M2 12h2"/>
                <path d="M20 12h2"/>
                <path d="m6.35 17.65-1.42 1.42"/>
                <path d="m19.07 4.93-1.42 1.42"/>
            </svg>
        `;
    } else {
        // Bulan putih saat mode terang
        themeToggle.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="22" height="22" viewBox="0 0 24 24"
                fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M20.9 13A9 9 0 0 1 11 3.1
                9 9 0 1 0 20.9 13Z"/>
            </svg>
        `;
    }

    themeToggle.style.color = '#ffffff';
    themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
    );
}

updateThemeIcon();

// Ganti tema
if (themeToggle) {
    themeToggle.addEventListener('click', function () {
        document.body.classList.toggle('dark-mode');

        const theme = document.body.classList.contains('dark-mode')
            ? 'dark'
            : 'light';

        localStorage.setItem('donutify-theme', theme);
        updateThemeIcon();
    });
}

// Buka dan tutup sidebar di HP
if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function () {
        sidebar.classList.toggle('show');
    });
}
