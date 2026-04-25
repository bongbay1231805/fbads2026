const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");
const overlay = document.getElementById("menuOverlay");
const navItems = document.querySelectorAll(".nav-item");
const lessonParts = document.querySelectorAll(".lesson-part");
const pageLoader = document.getElementById("pageLoader");
const copyButtons = document.querySelectorAll(".copy-btn");

const lessonVisibilityConfig = {
    "index.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
    "lesson2.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
    "lesson3.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
    "lesson4.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
    "lesson5.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
    "lesson6.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
    "lesson7.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
    "lesson8.html": {
        locked: false,
        title: "Bài học đang chờ mở",
        message: "Vui lòng chờ video mới xuất bản để xem bài học này.",
    },
};

function getCurrentPageKey() {
    const pathname = window.location.pathname;
    if (!pathname || pathname === "/") return "index.html";

    const segments = pathname.split("/").filter(Boolean);
    const current = segments[segments.length - 1];
    return current || "index.html";
}

function ensureReleasePopup() {
    let popup = document.querySelector(".release-popup");
    if (popup) return popup;

    popup = document.createElement("aside");
    popup.className = "release-popup";
    popup.setAttribute("aria-live", "polite");
    popup.innerHTML = `
        <div class="release-popup__title">Slide này chưa mở</div>
        <div class="release-popup__text">Vui lòng chờ video mới xuất bản để xem nội dung này.</div>
    `;

    document.body.appendChild(popup);
    return popup;
}

function showReleasePopup(message) {
    const popup = ensureReleasePopup();
    const text = popup.querySelector(".release-popup__text");
    if (text && message) {
        text.textContent = message;
    }

    popup.classList.add("is-visible");
    window.clearTimeout(showReleasePopup.hideTimer);
    showReleasePopup.hideTimer = window.setTimeout(() => {
        popup.classList.remove("is-visible");
    }, 2800);
}

function lockConfiguredLesson() {
    const pageKey = getCurrentPageKey();
    const lessonConfig = lessonVisibilityConfig[pageKey];
    if (!lessonConfig || !lessonConfig.locked) return;

    const title = lessonConfig.title || "Bài học đang chờ mở";
    const message = lessonConfig.message || "Vui lòng chờ video mới xuất bản để xem bài học này.";

    lessonParts.forEach((section) => {
        if (!section || section.classList.contains("is-locked")) return;

        const lockOverlay = document.createElement("div");
        section.classList.add("is-locked");
        section.setAttribute("aria-disabled", "true");

        lockOverlay.className = "slide-lock-overlay";
        lockOverlay.innerHTML = `
            <div class="slide-lock-card">
                <div class="slide-lock-badge">Tạm khóa</div>
                <h3 class="slide-lock-title">${title}</h3>
                <p class="slide-lock-text">${message}</p>
            </div>
        `;

        lockOverlay.addEventListener("click", () => {
            showReleasePopup(message);
        });

        section.appendChild(lockOverlay);
    });

    showReleasePopup(message);
}

function fixLessonOneMechanismSlide() {
    const section = document.getElementById("part-3");
    const isLessonOne =
        window.location.pathname.endsWith("/index.html") ||
        window.location.pathname === "/" ||
        window.location.pathname.endsWith("/giaotrinhfbads2026/");

    if (!section || !isLessonOne) return;

    const textContent = section.querySelector(".text-content");
    const image = section.querySelector(".image-content img");
    if (!textContent || !image) return;

    textContent.innerHTML = `
        <span class="subtitle">Cơ chế vận hành</span>
        <h2>Quảng cáo Facebook hoạt động như thế nào?</h2>
        <p>Facebook Ads không phân phối ngẫu nhiên. Hệ thống vận hành theo 4 bước:</p>
        <ul>
            <li><strong>Bước 1:</strong> Bạn đưa vào nội dung, tệp khách, ngân sách và mục tiêu.</li>
            <li><strong>Bước 2:</strong> Facebook đưa quảng cáo vào phiên đấu giá cạnh tranh.</li>
            <li><strong>Bước 3:</strong> AI chọn người có khả năng quan tâm hoặc mua cao nhất.</li>
            <li><strong>Bước 4:</strong> Dữ liệu từ kết quả thực tế được học lại để tối ưu cho lần sau.</li>
        </ul>
    `;

    image.alt = "Mô tả cơ chế Facebook Ads từ nhập dữ liệu, đấu giá, phân phối đến tối ưu";
}

function fixLessonTwoForbiddenKeywordsSlide() {
    const pathname = window.location.pathname;
    const isLessonTwo = pathname.endsWith("/lesson2.html") || pathname.endsWith("lesson2.html");
    if (!isLessonTwo) return;

    const section = document.getElementById("part-2");
    if (!section) return;

    const textContent = section.querySelector(".text-content");
    const image = section.querySelector(".image-content img");
    if (!textContent || !image) return;

    textContent.innerHTML = `
        <span class="subtitle">Những từ khóa "cấm kỵ" 2026</span>
        <h2>AI Facebook ghét từ gì?</h2>
        <p>Meta không công bố blacklist cố định theo từng từ. Nhưng AI review thường soi rất gắt các nhóm từ và kiểu diễn đạt sau:</p>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div>
                <h3 style="color: var(--accent-blue); margin-bottom: 0.5rem;">Sức khỏe 💊</h3>
                <p style="font-size: 0.9rem;">Trị dứt điểm, khỏi 100%, giảm cân thần tốc, tăng vòng 1, trị nám, trị mụn tận gốc, chữa yếu sinh lý, before/after quá đà.</p>
            </div>
            <div>
                <h3 style="color: var(--accent-blue); margin-bottom: 0.5rem;">Tài chính 💸</h3>
                <p style="font-size: 0.9rem;">Vay siêu tốc, duyệt trong 5 phút, lãi 0%, kiếm tiền dễ, lợi nhuận cam kết, x2 tài khoản, làm giàu nhanh, coin/token/đầu tư siêu lời.</p>
            </div>
            <div>
                <h3 style="color: var(--accent-blue); margin-bottom: 0.5rem;">Thuộc tính cá nhân 🎯</h3>
                <p style="font-size: 0.9rem;">Bạn béo/phụ khoa/yếu sinh lý/nợ xấu/thu nhập thấp/uống rượu nhiều? Những câu chạm thẳng vào bệnh, tài chính, tuổi, giới tính, tôn giáo rất dễ bị quét.</p>
            </div>
            <div>
                <h3 style="color: var(--accent-blue); margin-bottom: 0.5rem;">Cam kết quá đà ⚠️</h3>
                <p style="font-size: 0.9rem;">Bảo hành hiệu quả, chắc chắn ra đơn, cam kết có khách, tuyệt đối an toàn, bí mật 100%, không cần làm gì vẫn có tiền, số 1 thị trường.</p>
            </div>
        </div>
        <p style="margin-top: 1rem; font-size: 0.95rem;"><strong>Nhóm rủi ro cao khác:</strong> nội dung người lớn, thuốc lá/chất kích thích, giấy tờ giả, hack/tool lách luật, vũ khí, cờ bạc và dịch vụ tài chính bị cấm như payday loan, binary options, ICO hoặc CFD.</p>
        <p style="margin-top: 1rem; color: var(--accent-purple);">💡 <strong>Mẹo:</strong> Đừng hỏi trực diện hoặc cam kết kết quả. Hãy đổi sang cách viết trung tính hơn như <em>hỗ trợ</em>, <em>cải thiện</em>, <em>tham khảo</em>, <em>tùy cơ địa</em>, <em>kết quả phụ thuộc từng trường hợp</em>.</p>
    `;

    image.alt = "Checklist các nhóm từ khóa rủi ro cao trong quảng cáo Facebook Ads năm 2026";
}

function mountShareActions() {
    const container = document.querySelector(".lesson-container");
    if (!container || container.querySelector(".share-actions")) return;

    const shareBox = document.createElement("section");
    shareBox.className = "share-actions";
    shareBox.setAttribute("aria-label", "Chia sẻ trang");
    shareBox.innerHTML = `
        <div class="share-actions__label">Chia sẻ tài liệu này</div>
        <div class="share-actions__buttons">
            <a class="share-actions__btn share-actions__btn--facebook" href="#" target="_blank" rel="noopener noreferrer">Chia sẻ Facebook</a>
            <button type="button" class="share-actions__btn share-actions__btn--copy">Copy link</button>
        </div>
    `;

    container.appendChild(shareBox);

    const currentUrl = window.location.href;
    const facebookBtn = shareBox.querySelector(".share-actions__btn--facebook");
    const copyBtn = shareBox.querySelector(".share-actions__btn--copy");

    if (facebookBtn) {
        facebookBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    }

    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            let copied = false;

            try {
                await navigator.clipboard.writeText(currentUrl);
                copied = true;
            } catch {
                const tempTextarea = document.createElement("textarea");
                tempTextarea.value = currentUrl;
                tempTextarea.setAttribute("readonly", "");
                tempTextarea.style.position = "absolute";
                tempTextarea.style.left = "-9999px";
                document.body.appendChild(tempTextarea);
                tempTextarea.select();
                copied = document.execCommand("copy");
                document.body.removeChild(tempTextarea);
            }

            if (copied) {
                const originalLabel = copyBtn.textContent;
                copyBtn.textContent = "Đã copy link";
                copyBtn.classList.add("is-copied");
                setTimeout(() => {
                    copyBtn.textContent = originalLabel;
                    copyBtn.classList.remove("is-copied");
                }, 1400);
            }
        });
    }
}

function mountPromoBanner() {
    if (!document.body || document.querySelector(".promo-banner")) return;

    const banner = document.createElement("aside");
    banner.className = "promo-banner";
    banner.setAttribute("aria-label", "Thông báo ưu đãi từ Thắng Digital Marketing");
    banner.innerHTML = `
        <button type="button" class="promo-banner__toggle" aria-label="Ẩn thông báo quảng cáo">−</button>
        <div class="promo-banner__eyebrow">Thông báo</div>
        <div class="promo-banner__eyebrow">MỚI</div>
        <h2 class="promo-banner__title">Nâng cấp kỹ năng MKT</h2>
        <p class="promo-banner__text">Tài liệu + công cụ cho người chạy ads.</p>
        <a class="promo-banner__link" href="https://store.thang-dgm.com/" target="_blank" rel="noopener noreferrer">Nhận ngay</a>
    `;
    document.body.appendChild(banner);

    const bannerToggleBtn = banner.querySelector(".promo-banner__toggle");
    if (bannerToggleBtn) {
        bannerToggleBtn.addEventListener("click", () => {
            banner.classList.toggle("is-collapsed");
            const collapsed = banner.classList.contains("is-collapsed");
            bannerToggleBtn.textContent = collapsed ? "+" : "−";
            bannerToggleBtn.setAttribute("aria-label", collapsed ? "Mở thông báo quảng cáo" : "Ẩn thông báo quảng cáo");
        });
    }
}

mountShareActions();
mountPromoBanner();
fixLessonOneMechanismSlide();
fixLessonTwoForbiddenKeywordsSlide();
lockConfiguredLesson();

function setMenuState(isOpen) {
    if (!sidebar || !toggleBtn || !overlay) return;

    sidebar.classList.toggle("active", isOpen);
    overlay.classList.toggle("active", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
}

if (sidebar && toggleBtn && overlay) {
    toggleBtn.addEventListener("click", () => {
        const isOpen = !sidebar.classList.contains("active");
        setMenuState(isOpen);
    });

    overlay.addEventListener("click", () => setMenuState(false));

    navItems.forEach((item) => {
        item.addEventListener("click", () => {
            if (window.innerWidth <= 768) setMenuState(false);
        });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) setMenuState(false);
    });
}

if (lessonParts.length > 0 && "IntersectionObserver" in window) {
    document.body.classList.add("js-enabled");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                }
            });
        },
        { threshold: 0.14, rootMargin: "0px 0px -12% 0px" }
    );

    lessonParts.forEach((section) => observer.observe(section));
} else if (lessonParts.length > 0) {
    lessonParts.forEach((section) => section.classList.add("is-visible"));
}

if (pageLoader) {
    window.addEventListener("load", () => {
        setTimeout(() => {
            pageLoader.classList.add("hidden");
        }, 450);
    });
}

copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
        const targetId = button.getAttribute("data-copy-target");
        if (!targetId) return;

        const source = document.getElementById(targetId);
        if (!source) return;

        const promptText = source.textContent.trim();
        let copied = false;

        try {
            await navigator.clipboard.writeText(promptText);
            copied = true;
        } catch {
            const tempTextarea = document.createElement("textarea");
            tempTextarea.value = promptText;
            tempTextarea.setAttribute("readonly", "");
            tempTextarea.style.position = "absolute";
            tempTextarea.style.left = "-9999px";
            document.body.appendChild(tempTextarea);
            tempTextarea.select();
            copied = document.execCommand("copy");
            document.body.removeChild(tempTextarea);
        }

        if (copied) {
            const originalLabel = button.textContent;
            button.classList.add("is-copied");
            button.textContent = "Đã copy";
            setTimeout(() => {
                button.classList.remove("is-copied");
                button.textContent = originalLabel;
            }, 1400);
        }
    });
});
