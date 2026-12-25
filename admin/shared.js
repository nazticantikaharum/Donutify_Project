
// ==========================================
// DONUTIFY - SHARED.JS
// HTML + CSS + JAVASCRIPT
// ==========================================

// ==========================================
// DATA PRODUK AWAL
// ==========================================

const SEED_PRODUCTS = [
    {id:"DNT011",name:"Donat Gula Putih",category:"Donat",price:6000,stock:8,image:"5068132b0113469cb699c13141a76330.png",minStock:5,active:true},
    {id:"DNT010",name:"Donat Gula",category:"Donat",price:6000,stock:18,image:"27987595a8ea80386f6105417445ee58.png",minStock:5,active:true},
    {id:"CKS009",name:"Ube Cheese Cookies",category:"Cookies",price:10000,stock:20,image:"7773c830a0e445168f854929f03fcaa6.png",minStock:5,active:true},
    {id:"CKS008",name:"Monster Blue Cookies",category:"Cookies",price:10000,stock:6,image:"a284eaf0748390066817ef21c66b0744.png",minStock:5,active:true},
    {id:"CKS007",name:"Classic Original Cookies",category:"Cookies",price:7000,stock:9,image:"cb952ac30aac959584e17374f63b1e24.png",minStock:5,active:true},
    {id:"DNT015",name:"Donat Caramel",category:"Donat",price:10000,stock:14,image:"3a9c7fd89750f4fec9ddd49a18a26345.png",minStock:5,active:true},
    {id:"DNT014",name:"Donat Vanilla",category:"Donat",price:7000,stock:18,image:"27987595a8ea80386f6105417445ee58.png",minStock:5,active:true},
    {id:"DNT013",name:"Donat Almond",category:"Donat",price:8000,stock:12,image:"267ea7ed6b51a9fb54f97f48779090af.png",minStock:5,active:true},
    {id:"DNT012",name:"Donat Red Velvet",category:"Donat",price:11000,stock:4,image:"1ebfc9ce3f42ca980046cbcc0c773959.png",minStock:5,active:true},
    {id:"DNT009",name:"Donat Cokelat",category:"Donat",price:8000,stock:24,image:"0b2657c3b5176f11685ec8acb74bbe0c.png",minStock:5,active:true},
    {id:"DNT008",name:"Donat Strawberry",category:"Donat",price:9000,stock:18,image:"c93f43b5017cf8369acaa5c65c9aa0e5.png",minStock:5,active:true},
    {id:"DNT007",name:"Donat Tiramisu",category:"Donat",price:10000,stock:15,image:"da1ef85346481582c0306bc71e18d3da.png",minStock:5,active:true},
    {id:"DNT006",name:"Donat Matcha",category:"Donat",price:10000,stock:12,image:"1cfbca55b64771cad0b0412f3f35e937.png",minStock:5,active:true},
    {id:"DNT005",name:"Donat Keju",category:"Donat",price:9000,stock:20,image:"27987595a8ea80386f6105417445ee58.png",minStock:5,active:true},
    {id:"DNT004",name:"Donat Oreo",category:"Donat",price:10000,stock:16,image:"94a928c0a49e5ce337e2e4aa7f32dd4a.png",minStock:5,active:true},
    {id:"CKS006",name:"Cookies Cokelat",category:"Cookies",price:12000,stock:14,image:"0c385d50804b792c73007009bec58c46.png",minStock:5,active:true},
    {id:"CKS005",name:"Cookies Red Velvet",category:"Cookies",price:13000,stock:10,image:"a5c9ead6fd275f6439b78b5267f2840f.png",minStock:5,active:true},
    {id:"CKS004",name:"Cookies Almond",category:"Cookies",price:12000,stock:11,image:"267ea7ed6b51a9fb54f97f48779090af.png",minStock:5,active:true},
    {id:"CKS003",name:"Cookies Lotus",category:"Cookies",price:12000,stock:13,image:"3ba801b6aa009c54bdf1f5a5b3c44061.png",minStock:5,active:true},
    {id:"MNM003",name:"Minuman Matcha",category:"Minuman",price:12000,stock:7,image:"1421d2e0c38586532f1a866e40270533.png",minStock:5,active:true},
    {id:"MNM002",name:"Minuman Strawberry",category:"Minuman",price:14000,stock:8,image:"b999a04501f7c16ed95f11e8946b7a92.png",minStock:5,active:true},
    {id:"MNM001",name:"Minuman Cokelat",category:"Minuman",price:13000,stock:9,image:"a1bda3abd01c9aa5e8373e193c53cc80.png",minStock:5,active:true}
];

// ==========================================
// PENYIMPANAN
// ==========================================

const STORAGE = {
    products: "donutify_products",
    categories: "donutify_categories",
    users: "donutify_users",
    movements: "donutify_stock_moves",
    transactions: "donutify_transactions"
};

function readStore(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.error("Gagal membaca data:", error);
        return fallback;
    }
}

function writeStore(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("Gagal menyimpan data:", error);
        alert("Penyimpanan browser penuh. Coba gunakan foto yang lebih kecil.");
        return false;
    }
}

// ==========================================
// PRODUK
// ==========================================

function getProducts() {
    let products = readStore(STORAGE.products, null);

    if (!products) {
        products = SEED_PRODUCTS.map(item => ({...item}));
        writeStore(STORAGE.products, products);
    }

    return products;
}

function setProducts(products) {
    return writeStore(STORAGE.products, products);
}

// ==========================================
// KATEGORI
// ==========================================

function getCategories() {
    let categories = readStore(STORAGE.categories, null);

    if (!categories) {
        categories = [
            {name:"Donat",description:"Aneka donat"},
            {name:"Cookies",description:"Aneka cookies"},
            {name:"Minuman",description:"Minuman Donutify"}
        ];

        writeStore(STORAGE.categories, categories);
    }

    return categories;
}

function setCategories(categories) {
    return writeStore(STORAGE.categories, categories);
}

// ==========================================
// PENGGUNA
// ==========================================

function getUsers() {
    let users = readStore(STORAGE.users, null);

    if (!users) {
        users = [
            {
                name:"Admin",
                username:"admin",
                role:"Administrator",
                active:true
            },
            {
                name:"Kasir Donutify",
                username:"kasir",
                role:"Kasir",
                active:true
            }
        ];

        writeStore(STORAGE.users, users);
    }

    return users;
}

function setUsers(users) {
    return writeStore(STORAGE.users, users);
}

// ==========================================
// TRANSAKSI
// ==========================================

function getTransactions() {
    let transactions = readStore(STORAGE.transactions, null);

    if (!transactions) {
        transactions = [];
        writeStore(STORAGE.transactions, transactions);
    }

    return transactions;
}

function setTransactions(transactions) {
    return writeStore(STORAGE.transactions, transactions);
}

// ==========================================
// RIWAYAT STOK
// ==========================================

function getMovements() {
    return readStore(STORAGE.movements, []);
}

function setMovements(movements) {
    return writeStore(STORAGE.movements, movements);
}

// ==========================================
// FORMAT RUPIAH
// ==========================================

function rupiah(number) {
    return "Rp " + Number(number || 0).toLocaleString("id-ID");
}

// ==========================================
// AMANKAN TEKS HTML
// ==========================================

function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
    }[character]));
}

// ==========================================
// UPLOAD FOTO PRODUK
// ==========================================

function uploadProductImage(file, callback) {
    if (!file) {
        callback(null);
        return;
    }

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Format foto harus JPG, PNG, atau WEBP.");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran foto maksimal 5 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        const image = new Image();

        image.onload = function() {
            const canvas = document.createElement("canvas");

            const maxWidth = 700;
            const maxHeight = 700;

            let width = image.width;
            let height = image.height;

            if (width > maxWidth || height > maxHeight) {
                const ratio = Math.min(
                    maxWidth / width,
                    maxHeight / height
                );

                width = Math.round(width * ratio);
                height = Math.round(height * ratio);
            }

            canvas.width = width;
            canvas.height = height;

            const context = canvas.getContext("2d");

            context.drawImage(image, 0, 0, width, height);

            const compressedImage = canvas.toDataURL(
                "image/jpeg",
                0.75
            );

            callback(compressedImage);
        };

        image.onerror = function() {
            alert("Foto tidak dapat dibaca.");
        };

        image.src = event.target.result;
    };

    reader.onerror = function() {
        alert("Gagal membaca foto.");
    };

    reader.readAsDataURL(file);
}

// ==========================================
// SUMBER FOTO PRODUK
// ==========================================

function productImg(file) {
    if (!file) {
        return "../assets/images/produk/default.png";
    }

    if (
        String(file).startsWith("data:image/") ||
        String(file).startsWith("https://") ||
        String(file).startsWith("http://")
    ) {
        return file;
    }

    return "../assets/images/produk/" +
        encodeURIComponent(file);
}

// ==========================================
// LOGIN DAN ROLE
// ==========================================

function getCurrentUser() {
    try {
        return JSON.parse(
            localStorage.getItem("donutify_session") || "null"
        );
    } catch (error) {
        return null;
    }
}

function normalizeRole(role) {
    const value = String(role || "").trim().toLowerCase();

    if (
        value === "admin" ||
        value === "administrator" ||
        value.includes("admin")
    ) {
        return "admin";
    }

    if (
        value === "kasir" ||
        value.includes("cashier")
    ) {
        return "kasir";
    }

    return value;
}

function requireRole(role) {
    const user = getCurrentUser();

    if (!user) {
        location.replace("../login.html");
        return null;
    }

    const currentRole = normalizeRole(user.role);

    if (role && currentRole !== normalizeRole(role)) {
        if (currentRole === "admin") {
            location.replace("dashboard.html");
        } else if (currentRole === "kasir") {
            location.replace("../kasir/dashboard.html");
        } else {
            location.replace("../login.html");
        }

        return null;
    }

    user.role = currentRole;

    return user;
}

function logout() {
    localStorage.removeItem("donutify_session");
    location.href = "../login.html";
}

// ==========================================
// SIDEBAR DAN HEADER ADMIN
// ==========================================

function renderShell(
    active,
    title,
    subtitle = "Selamat datang di Donutify!"
) {
    const current = requireRole("admin");

    if (!current) return;

    // MENU ADMIN TANPA TRANSAKSI
    const nav = [
        [
            "MENU UTAMA",
            [
                ["dashboard","layout-dashboard","Dashboard","dashboard.html"]
            ]
        ],
        [
            "MASTER DATA",
            [
                ["produk","package","Produk","produk.html"],
                ["kategori","layers","Kategori","kategori.html"],
                ["stok","boxes","Manajemen Stok","stok.html"]
            ]
        ],
        [
            "LAPORAN",
            [
                ["laporan","file-text","Laporan","laporan.html"]
            ]
        ],
        [
            "PENGATURAN",
            [
                ["pengguna","users","Manajemen User","pengguna.html"]
            ]
        ]
    ];

    const app = document.getElementById("app");

    if (!app) {
        console.error("Elemen #app tidak ditemukan.");
        return;
    }

    const userName = esc(current.name || "Admin");
    const initial = userName.charAt(0).toUpperCase();

    app.innerHTML = `
        <aside class="sidebar">

            <div class="brand">
                <img
                    src="../assets/images/logo/logo.png"
                    alt="Logo Donutify"
                    onerror="this.style.display='none'"
                >
                <b>Donutify</b>
            </div>

            <nav>
                ${nav.map(([group, items]) => `
                    <div class="nav-group">

                        <div class="nav-label">${group}</div>

                        ${items.map(([id, icon, label, url]) => `
                            <a
                                class="nav-link ${active === id ? "active" : ""}"
                                href="${url}"
                            >
                                <i data-lucide="${icon}"></i>
                                <span>${label}</span>
                            </a>
                        `).join("")}

                    </div>
                `).join("")}
            </nav>

            <div class="side-user">

                <span class="avatar">${initial}</span>

                <div>
                    <b>${userName}</b>
                    <small>Administrator</small>
                </div>

                <button
                    class="icon-btn"
                    onclick="logout()"
                    title="Keluar"
                >
                    <i data-lucide="log-out"></i>
                </button>

            </div>

        </aside>

        <main class="main">

            <header class="topbar">

                <div>
                    <b>${esc(title)}</b>
                    <small>${esc(subtitle)}</small>
                </div>

                <div class="top-actions">

                    <span id="currentDate"></span>

                    <span class="avatar">${initial}</span>

                    <div class="user-label">
                        <b>${userName}</b>
                        <small>Administrator</small>
                    </div>

                    <button
                        class="icon-btn"
                        onclick="logout()"
                        title="Keluar"
                    >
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

    const dateElement = document.getElementById("currentDate");

    if (dateElement) {
        dateElement.textContent =
            new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });
    }
}

// ==========================================
// SELESAI
// ==========================================
