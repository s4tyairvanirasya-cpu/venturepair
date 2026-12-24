```javascript
/* ==========================================
   VENTUREPAIR - JAVASCRIPT
   ========================================== */


/* 1. MENAMPILKAN NOTIFIKASI */

function showNotification(message) {
    let notification = document.querySelector(".notification-message");

    if (!notification) {
        notification = document.createElement("div");
        notification.className = "notification-message";

        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.classList.add("show");

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}


/* 2. TOMBOL NOTIFIKASI */

const notificationButton = document.querySelector(".notification-btn");

if (notificationButton) {
    notificationButton.addEventListener("click", function () {
        showNotification("Belum ada notifikasi baru.");
    });
}


/* 3. MENYIMPAN DATA PROFIL */

function saveProfile(name, email, role) {
    const profile = {
        name: name,
        email: email,
        role: role
    };

    localStorage.setItem(
        "venturepairProfile",
        JSON.stringify(profile)
    );

    showNotification("Profil berhasil disimpan!");
}


/* 4. MENGAMBIL DATA PROFIL */

function getProfile() {
    const savedProfile = localStorage.getItem("venturepairProfile");

    if (savedProfile) {
        return JSON.parse(savedProfile);
    }

    return null;
}


/* 5. MENAMPILKAN NAMA PENGGUNA */

function updateUserName() {
    const profile = getProfile();

    if (!profile) return;

    const userName = document.querySelector(".user-profile h4");
    const avatar = document.querySelector(".user-avatar");
    const topbarAvatar = document.querySelector(".topbar-avatar");

    if (userName) {
        userName.textContent = profile.name;
    }

    if (avatar) {
        avatar.textContent = profile.name.charAt(0).toUpperCase();
    }

    if (topbarAvatar) {
        topbarAvatar.textContent = profile.name.charAt(0).toUpperCase();
    }
}


/* 6. MENYIMPAN PERAN PENGGUNA */

function saveRole(role) {
    localStorage.setItem("venturepairRole", role);

    showNotification("Peran berhasil dipilih: " + role);
}


/* 7. MENGAMBIL PERAN PENGGUNA */

function getRole() {
    return localStorage.getItem("venturepairRole");
}


/* 8. FUNGSI PENCARIAN PARTNER */

function searchPartner() {
    const searchInput = document.querySelector("#partnerSearch");

    if (!searchInput) return;

    const keyword = searchInput.value.toLowerCase();

    const partnerItems = document.querySelectorAll(".partner-item");

    partnerItems.forEach(function (partner) {
        const partnerName = partner.textContent.toLowerCase();

        if (partnerName.includes(keyword)) {
            partner.style.display = "flex";
        } else {
            partner.style.display = "none";
        }
    });
}


/* 9. FUNGSI FILTER PARTNER */

function filterPartner(category) {
    const partnerItems = document.querySelectorAll(".partner-item");

    partnerItems.forEach(function (partner) {
        const partnerCategory = partner.dataset.category;

        if (category === "all" || partnerCategory === category) {
            partner.style.display = "flex";
        } else {
            partner.style.display = "none";
        }
    });
}


/* 10. PROGRESS PROFIL */

function updateProfileProgress(percentage) {
    const progressFill = document.querySelector(".progress-fill");
    const progressNumber = document.querySelector(".progress-number");

    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }

    if (progressNumber) {
        progressNumber.textContent = percentage + "%";
    }

    localStorage.setItem("venturepairProgress", percentage);
}


/* 11. MENGAMBIL PROGRESS PROFIL */

function loadProfileProgress() {
    const savedProgress = localStorage.getItem("venturepairProgress");

    if (savedProgress !== null) {
        updateProfileProgress(Number(savedProgress));
    }
}


/* 12. TOMBOL MULAI SEKARANG */

const startButton = document.querySelector(".primary-button");

if (startButton) {
    startButton.addEventListener("click", function (event) {
        const destination = startButton.getAttribute("href");

        if (destination) {
            showNotification("Mengarahkan ke halaman berikutnya...");
        }
    });
}


/* 13. VALIDASI FORM */

function validateForm(formId) {
    const form = document.getElementById(formId);

    if (!form) return false;

    const inputs = form.querySelectorAll(
        "input[required], select[required], textarea[required]"
    );

    let valid = true;

    inputs.forEach(function (input) {
        if (!input.value.trim()) {
            input.classList.add("input-error");
            valid = false;
        } else {
            input.classList.remove("input-error");
        }
    });

    if (!valid) {
        showNotification("Mohon lengkapi semua bagian yang wajib diisi.");
    }

    return valid;
}


/* 14. MENYIMPAN DATA FORM */

function saveFormData(formId, storageKey) {
    const form = document.getElementById(formId);

    if (!form || !validateForm(formId)) return;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    localStorage.setItem(storageKey, JSON.stringify(data));

    showNotification("Data berhasil disimpan!");
}


/* 15. MEMUAT DATA FORM */

function loadFormData(formId, storageKey) {
    const form = document.getElementById(formId);

    if (!form) return;

    const savedData = localStorage.getItem(storageKey);

    if (!savedData) return;

    const data = JSON.parse(savedData);

    Object.keys(data).forEach(function (key) {
        const input = form.elements.namedItem(key);

        if (input) {
            input.value = data[key];
        }
    });
}


/* 16. LOGOUT */

function logout() {
    const confirmation = confirm(
        "Apakah kamu yakin ingin keluar?"
    );

    if (confirmation) {
        localStorage.removeItem("venturepairRole");

        showNotification("Kamu berhasil keluar.");

        setTimeout(function () {
            window.location.href = "index.html";
        }, 1000);
    }
}


/* 17. NAVIGASI MENU AKTIF */

function setActiveMenu() {
    const currentPage = window.location.pathname.split("/").pop();

    const menuItems = document.querySelectorAll(".menu-item");

    menuItems.forEach(function (item) {
        const link = item.getAttribute("href");

        item.classList.toggle("active", link === currentPage);
    });
}


/* 18. MENAMPILKAN TAHUN OTOMATIS */

function updateFooterYear() {
    const footer = document.querySelector(".footer");

    if (footer) {
        const yearText = footer.querySelector("p");

        if (yearText) {
            yearText.textContent =
                "© " + new Date().getFullYear() +
                " VenturePair. All Rights Reserved.";
        }
    }
}


/* 19. ANIMASI SAAT SCROLL */

function initializeScrollAnimation() {
    const cards = document.querySelectorAll(
        ".stat-card, .content-card"
    );

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    cards.forEach(function (card) {
        observer.observe(card);
    });
}


/* 20. INISIALISASI WEBSITE */

document.addEventListener("DOMContentLoaded", function () {

    updateUserName();

    loadProfileProgress();

    setActiveMenu();

    updateFooterYear();

    initializeScrollAnimation();

    console.log("VenturePair berhasil dijalankan!");

});


/* ==========================================
   AKHIR JAVASCRIPT VENTUREPAIR
   ========================================== */
```