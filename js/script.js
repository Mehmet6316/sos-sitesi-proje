document.addEventListener("DOMContentLoaded", () => {
  // 1. Kampanya Barı Kapatma
  const campaignBar = document.getElementById("campaignBar");
  const closeCampaignBtn = document.getElementById("closeCampaignBtn");

  if (closeCampaignBtn && campaignBar) {
    closeCampaignBtn.addEventListener("click", () => {
      campaignBar.classList.add("is-hidden");
    });
  }

  // 2. Sepet Yönetimi
  const cart = [];
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountDesktop = document.getElementById("cartCountDesktop");
  const cartCountMobile = document.getElementById("cartCountMobile");
  const checkoutBtn = document.getElementById("checkoutBtn");

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartCountDesktop) cartCountDesktop.textContent = totalCount;
    if (cartCountMobile) cartCountMobile.textContent = totalCount;
    if (cartTotalEl) cartTotalEl.textContent = `${totalPrice} ₺`;
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="text-center text-secondary py-5">
          <i class="bi bi-bag-x fs-1 d-block mb-3 opacity-50"></i>
          <p class="mb-0">Sepetinizde henüz ürün bulunmuyor.</p>
        </div>
      `;
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
      <div class="d-flex justify-content-between align-items-center py-3 border-bottom border-secondary-subtle">
        <div>
          <h6 class="mb-1 fw-semibold text-light">${item.name}</h6>
          <small class="text-secondary">${item.price} ₺ / adet</small>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-sm btn-outline-secondary cart-dec" data-id="${item.id}" type="button">-</button>
          <span class="fw-semibold px-1">${item.qty}</span>
          <button class="btn btn-sm btn-outline-secondary cart-inc" data-id="${item.id}" type="button">+</button>
          <button class="btn btn-sm btn-outline-danger ms-1 cart-remove" data-id="${item.id}" type="button" aria-label="Ürünü Sil">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    `
      )
      .join("");
  }

  // Sepete Ekle Butonları
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);

      const existing = cart.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }

      updateCartUI();

      // Kısa görsel geri bildirim
      const originalHTML = btn.innerHTML;
      btn.innerHTML = `<i class="bi bi-check-lg me-1"></i> Eklendi`;
      btn.classList.add("disabled");
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove("disabled");
      }, 900);
    });
  });

  // Sepet İçi Artır / Azalt / Sil
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (e) => {
      const decBtn = e.target.closest(".cart-dec");
      const incBtn = e.target.closest(".cart-inc");
      const removeBtn = e.target.closest(".cart-remove");

      if (incBtn) {
        const item = cart.find((i) => i.id === incBtn.dataset.id);
        if (item) item.qty += 1;
        updateCartUI();
      } else if (decBtn) {
        const index = cart.findIndex((i) => i.id === decBtn.dataset.id);
        if (index !== -1) {
          if (cart[index].qty > 1) {
            cart[index].qty -= 1;
          } else {
            cart.splice(index, 1);
          }
          updateCartUI();
        }
      } else if (removeBtn) {
        const index = cart.findIndex((i) => i.id === removeBtn.dataset.id);
        if (index !== -1) {
          cart.splice(index, 1);
          updateCartUI();
        }
      }
    });
  }

  // Siparişi Tamamla
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) return;
      alert("Siparişiniz başarıyla alındı! Teşekkür ederiz.");
      cart.length = 0;
      updateCartUI();
    });
  }

  // İletişim Formu
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      if (contactFeedback) {
        contactFeedback.classList.remove("d-none");
        setTimeout(() => contactFeedback.classList.add("d-none"), 4000);
      }
    });
  }

  updateCartUI();

  // 3. İnteraktif 4 Ürünlü Vitrin (Showcase)
  const showcaseNo = document.getElementById("showcaseNo");
  const showcaseName = document.getElementById("showcaseName");
  const showcaseCircle = document.getElementById("showcaseCircle");
  const showcaseProps = document.getElementById("showcaseProps");
  const prevProductBtn = document.getElementById("prevProductBtn");
  const nextProductBtn = document.getElementById("nextProductBtn");
  const showcaseShopBtn = document.getElementById("showcaseShopBtn");

  const bottleLabelBorder = document.getElementById("bottleLabelBorder");
  const bottleLabelSub = document.getElementById("bottleLabelSub");
  const bottleLabelCircle = document.getElementById("bottleLabelCircle");
  const bottleLabelTag = document.getElementById("bottleLabelTag");
  const bottleLabelFlavor = document.getElementById("bottleLabelFlavor");

  // Ortak Sarımsak + Maydanoz SVG (Ürün 3 ve Ürün 4 için)
  const garlicParsleySVG = `
    <svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Maydanoz Yaprağı -->
      <path d="M58 45 C42 20, 62 5, 74 22 C88 8, 104 26, 86 44 C98 52, 82 68, 66 54 Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
      <!-- Bütün Sarımsak -->
      <ellipse cx="48" cy="68" rx="26" ry="24" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2"/>
      <path d="M48 44 C40 58, 40 78, 48 92 M48 44 C56 58, 56 78, 48 92" stroke="#d6d3d1" stroke-width="1.5" fill="none"/>
      <path d="M46 44 L48 34 L50 44" fill="#d6d3d1"/>
      <!-- 2 Sarımsak Dişi -->
      <path d="M74 72 C84 58, 98 66, 92 84 C88 94, 72 90, 74 72 Z" fill="#fafaf9" stroke="#a8a29e" stroke-width="2"/>
      <path d="M22 76 C12 66, 18 52, 30 62 C36 68, 30 82, 22 76 Z" fill="#fafaf9" stroke="#a8a29e" stroke-width="2"/>
    </svg>
  `;

  const showcaseProducts = [
    {
      no: "ÜRÜN NO 1",
      name: "Füme Şeftali Chipotle",
      labelTag: "NO.1",
      labelFlavor: "ŞEFTALİ CHIPOTLE",
      circleColor: "#f4974b",
      renderProps: () => `
        <!-- Sağ Üst: Şeftali Dilimi -->
        <div class="prop-item prop-top-right">
          <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 65 Q50 10 88 55 Q65 82 15 65 Z" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/>
            <path d="M25 62 Q52 24 78 54" stroke="#fed7aa" stroke-width="4" fill="none" stroke-linecap="round"/>
          </svg>
        </div>
        <!-- Sol Alt: Hareketli Yüz İfadeli Şeftali (Şaşırmış, Gülümseyen, Kalp Gözlü) -->
        <div class="prop-item prop-bottom-left">
          <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
            <!-- Yaprak -->
            <path d="M68 30 C45 10, 20 18, 16 32 C38 38, 56 38, 68 30 Z" fill="#4ade80" stroke="#166534" stroke-width="2"/>
            <!-- Şeftali Gövde -->
            <circle cx="70" cy="78" r="48" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/>
            <path d="M70 30 C82 55, 82 100, 70 126" stroke="#ea580c" stroke-width="2" fill="none"/>
            <!-- İfade 1: Gülümseyen -->
            <g class="face-expr active" data-expr="0">
              <circle cx="52" cy="72" r="9" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="88" cy="72" r="9" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="54" cy="73" r="4" fill="#000"/>
              <circle cx="90" cy="73" r="4" fill="#000"/>
              <path d="M52 94 Q70 108 88 94" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/>
            </g>
            <!-- İfade 2: Şaşırmış -->
            <g class="face-expr" data-expr="1">
              <circle cx="52" cy="72" r="10" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="88" cy="72" r="10" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="52" cy="72" r="4" fill="#000"/>
              <circle cx="88" cy="72" r="4" fill="#000"/>
              <ellipse cx="70" cy="98" rx="7" ry="10" fill="#000"/>
            </g>
            <!-- İfade 3: Gözleri Kalp -->
            <g class="face-expr" data-expr="2">
              <path d="M52 78 C42 70, 42 60, 52 65 C62 60, 62 70, 52 78 Z" fill="#ef4444" stroke="#000" stroke-width="2"/>
              <path d="M88 78 C78 70, 78 60, 88 65 C98 60, 98 70, 88 78 Z" fill="#ef4444" stroke="#000" stroke-width="2"/>
              <path d="M52 92 Q70 112 88 92 Z" fill="#000"/>
              <path d="M62 100 Q70 106 78 100" stroke="#ef4444" stroke-width="3" fill="none"/>
            </g>
          </svg>
        </div>
      `
    },
    {
      no: "ÜRÜN NO 2",
      name: "Ezilmiş Ananaslı Sriracha",
      labelTag: "NO.2",
      labelFlavor: "ANANAS SRIRACHA",
      circleColor: "#eab308",
      renderProps: () => `
        <!-- Sağ Üst: Küçük Ananas Dilimi -->
        <div class="prop-item prop-top-right">
          <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 70 L50 15 L85 65 Q52 82 20 70 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
          </svg>
        </div>
        <!-- Sol Alt: Güneş Gözlüklü & Dil Çıkaran Havalı Ananas -->
        <div class="prop-item prop-bottom-left">
          <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
            <path d="M38 18 L98 34 L120 106 Q72 132 22 96 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
            <!-- Güneş Gözlüğü -->
            <path d="M34 56 L66 60 L62 76 Q48 80 34 70 Z" fill="#09090b"/>
            <path d="M72 60 L108 58 L104 74 Q88 80 74 74 Z" fill="#09090b"/>
            <line x1="65" y1="62" x2="73" y2="62" stroke="#09090b" stroke-width="3"/>
            <path d="M46 61 L42 68 L48 68 L44 74" stroke="#fff" stroke-width="2" fill="none"/>
            <path d="M88 61 L84 68 L90 68 L86 74" stroke="#fff" stroke-width="2" fill="none"/>
            <!-- İfade 1: Kendinden Emin Sırıtış -->
            <g class="face-expr active" data-expr="0">
              <path d="M48 88 Q72 98 94 86 L90 102 Q70 108 50 100 Z" fill="#fff" stroke="#000" stroke-width="2.5"/>
            </g>
            <!-- İfade 2: Dilini Çıkaran -->
            <g class="face-expr" data-expr="1">
              <path d="M46 88 Q72 94 94 86" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/>
              <path d="M68 90 C78 90, 92 104, 84 114 C76 120, 66 106, 68 90 Z" fill="#ef4444" stroke="#000" stroke-width="2.5"/>
            </g>
          </svg>
        </div>
      `
    },
    {
      no: "ÜRÜN NO 3",
      name: "Ezilmiş Habanero Sarımsak",
      labelTag: "NO.3",
      labelFlavor: "HABANERO SARIMSAK",
      circleColor: "#d94e14",
      renderProps: () => `
        <!-- Sol Üst: Sarımsak + 2 Diş + Maydanoz -->
        <div class="prop-item prop-top-left">
          ${garlicParsleySVG}
        </div>
        <!-- Sağ Alt: Nefes Alıp Alev Püskürten Habanero Biber -->
        <div class="prop-item prop-bottom-right">
          <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" style="transform: rotate(10deg);">
            <path d="M68 10 Q74 26 70 38" stroke="#65a30d" stroke-width="6" stroke-linecap="round" fill="none"/>
            <path d="M32 50 C28 36, 108 36, 108 58 C112 96, 86 126, 64 124 C42 122, 26 92, 32 50 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2.5"/>
            <!-- Gözler -->
            <ellipse cx="56" cy="64" rx="9" ry="12" fill="#fff" stroke="#000" stroke-width="2.5"/>
            <ellipse cx="82" cy="64" rx="9" ry="12" fill="#fff" stroke="#000" stroke-width="2.5"/>
            <circle cx="54" cy="65" r="4" fill="#000"/>
            <circle cx="80" cy="65" r="4" fill="#000"/>
            <!-- İfade 1: Derin Nefes / Şişmiş Yanaklar -->
            <g class="face-expr active" data-expr="0">
              <ellipse cx="66" cy="92" rx="12" ry="10" fill="#000"/>
              <path d="M84 86 Q94 94 84 102" stroke="#000" stroke-width="2.5" fill="none"/>
            </g>
            <!-- İfade 2: Alev Püskürten -->
            <g class="face-expr" data-expr="1">
              <ellipse cx="62" cy="92" rx="6" ry="8" fill="#000"/>
              <path d="M56 92 L10 82 L24 94 L6 102 L56 96 Z" fill="#facc15" stroke="#dc2626" stroke-width="2"/>
            </g>
          </svg>
        </div>
      `
    },
    {
      no: "ÜRÜN NO 4",
      name: "Ezilmiş Kiraz Sarımsağı",
      labelTag: "NO.4",
      labelFlavor: "KİRAZ SARIMSAK",
      circleColor: "#dc2626",
      renderProps: () => `
        <!-- Sağ Üst: 3. Üründeki Sarımsak + Maydanoz -->
        <div class="prop-item prop-top-right">
          ${garlicParsleySVG}
        </div>
        <!-- Sol Alt: Gözlerini Kısıp Yukarı Bakan & Dil Çıkaran Oyuncu Kiraz -->
        <div class="prop-item prop-bottom-left">
          <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
            <path d="M68 12 Q64 28 70 42" stroke="#65a30d" stroke-width="5" stroke-linecap="round" fill="none"/>
            <path d="M70 40 C42 36, 22 60, 26 88 C30 116, 52 128, 70 124 C88 128, 110 116, 114 88 C118 60, 98 36, 70 40 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/>
            <!-- İfade 1: Gözünü Kısıp Yukarı Bakan Oyuncu Gülümseme -->
            <g class="face-expr active" data-expr="0">
              <path d="M40 66 L62 72 Q50 82 40 72 Z" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="51" cy="72" r="3" fill="#000"/>
              <circle cx="86" cy="70" r="11" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="86" cy="67" r="4" fill="#000"/>
              <path d="M44 94 Q68 108 92 92" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/>
              <path d="M76 97 Q88 94 86 105 Q78 106 76 97 Z" fill="#ef4444" stroke="#000" stroke-width="2"/>
            </g>
            <!-- İfade 2: Dilini Çıkaran Oyuncu Kiraz -->
            <g class="face-expr" data-expr="1">
              <circle cx="52" cy="68" r="11" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="88" cy="68" r="11" fill="#fff" stroke="#000" stroke-width="2.5"/>
              <circle cx="52" cy="64" r="4" fill="#000"/>
              <circle cx="88" cy="64" r="4" fill="#000"/>
              <path d="M46 90 Q70 102 94 90" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/>
              <path d="M62 94 C62 114, 78 114, 78 94 Z" fill="#ef4444" stroke="#000" stroke-width="2.5"/>
            </g>
          </svg>
        </div>
      `
    }
  ];

  let currentProductIndex = 0;
  let exprInterval = null;

  function startFaceAnimation() {
    if (exprInterval) clearInterval(exprInterval);
    const exprs = showcaseProps ? showcaseProps.querySelectorAll(".face-expr") : [];
    if (exprs.length <= 1) return;

    let exprIdx = 0;
    exprInterval = setInterval(() => {
      exprs.forEach((el) => el.classList.remove("active"));
      exprIdx = (exprIdx + 1) % exprs.length;
      if (exprs[exprIdx]) exprs[exprIdx].classList.add("active");
    }, 1500);
  }

  function renderShowcase(index) {
    const product = showcaseProducts[index];
    if (!product) return;

    if (showcaseNo) showcaseNo.textContent = product.no;
    if (showcaseName) showcaseName.textContent = product.name;
    if (showcaseCircle) showcaseCircle.style.backgroundColor = product.circleColor;
    if (bottleLabelBorder) bottleLabelBorder.setAttribute("stroke", product.circleColor);
    if (bottleLabelSub) bottleLabelSub.setAttribute("fill", product.circleColor);
    if (bottleLabelCircle) bottleLabelCircle.setAttribute("stroke", product.circleColor);
    if (bottleLabelTag) bottleLabelTag.textContent = product.labelTag;
    if (bottleLabelFlavor) bottleLabelFlavor.textContent = product.labelFlavor;

    if (showcaseProps) {
      showcaseProps.innerHTML = product.renderProps();
      startFaceAnimation();
    }
  }

  if (prevProductBtn) {
    prevProductBtn.addEventListener("click", () => {
      currentProductIndex = (currentProductIndex - 1 + showcaseProducts.length) % showcaseProducts.length;
      renderShowcase(currentProductIndex);
    });
  }

  if (nextProductBtn) {
    nextProductBtn.addEventListener("click", () => {
      currentProductIndex = (currentProductIndex + 1) % showcaseProducts.length;
      renderShowcase(currentProductIndex);
    });
  }

  if (showcaseShopBtn) {
    showcaseShopBtn.addEventListener("click", () => {
      const shopSection = document.getElementById("satin-alma");
      if (shopSection) shopSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  renderShowcase(currentProductIndex);
});


// =====================================================
// YÜZEN MEYVE & SEBZELER: SCROLL + FARE PARALLAX
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const stackSection = document.getElementById("temiz-icerik");
  const produceItems = document.querySelectorAll("#temiz-icerik .produce-item");
  if (!stackSection || produceItems.length === 0) return;

  let mouseX = 0;
  let mouseY = 0;
  let ticking = false;

  function updateProduceParallax() {
    const rect = stackSection.getBoundingClientRect();
    const sectionCenterOffset = rect.top + rect.height / 2 - window.innerHeight / 2;

    produceItems.forEach((item) => {
      const speed = parseFloat(item.getAttribute("data-parallax-speed") || "0.12");
      const scrollYOffset = sectionCenterOffset * speed * -0.35;
      const mouseXOffset = mouseX * speed * 90;
      const mouseYOffset = mouseY * speed * 90;

      item.style.transform = `translate3d(${mouseXOffset.toFixed(1)}px, ${(scrollYOffset + mouseYOffset).toFixed(1)}px, 0)`;
    });

    ticking = false;
  }

  function requestParallaxTick() {
    if (!ticking) {
      window.requestAnimationFrame(updateProduceParallax);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestParallaxTick, { passive: true });
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX / window.innerWidth - 0.5;
    mouseY = e.clientY / window.innerHeight - 0.5;
    requestParallaxTick();
  }, { passive: true });

  updateProduceParallax();
});


// =====================================================
// CHOOSE YOUR WEAPON: EĞİK KARTLARIN SCROLL İLE HİZALANMASI
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const weaponCards = document.querySelectorAll(".weapon-product-card");
  if (weaponCards.length === 0) return;

  weaponCards.forEach((card) => {
    const tilt = card.getAttribute("data-tilt") || "0";
    card.style.setProperty("--card-tilt", `${tilt}deg`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-aligned");
        } else {
          entry.target.classList.remove("is-aligned");
        }
      });
    },
    { threshold: 0.3 }
  );

  weaponCards.forEach((card) => observer.observe(card));
});


// =====================================================
// BUILD YOUR 3 PACK & SAVE 150TL ETKİLEŞİMİ
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const optionCards = document.querySelectorAll(".pack-option-card");
  const slots = document.querySelectorAll(".pack-slot");
  const submitBtn = document.getElementById("packSubmitBtn");
  if (optionCards.length === 0 || slots.length === 0 || !submitBtn) return;

  const btnFront = submitBtn.querySelector(".pack-btn-front");
  const selectedSauces = [null, null, null];

  function createBottleSvg(sauce) {
    return `
      <svg viewBox="0 0 100 220" class="pack-bottle-svg" aria-hidden="true">
        <rect x="38" y="10" width="24" height="18" rx="3" fill="#120e0b"/>
        <path d="M36 28 L64 28 L70 62 L78 86 L78 198 Q78 208 68 208 L32 208 Q22 208 22 198 L22 86 L30 62 Z" fill="#181412" stroke="#f5e6cf" stroke-width="2"/>
        <rect x="28" y="96" width="44" height="80" rx="5" fill="#f5e6cf"/>
        <circle cx="50" cy="122" r="12" fill="${sauce.color}"/>
        <text x="50" y="150" text-anchor="middle" font-size="7.5" font-weight="700" fill="#120e0b">${sauce.labelTop}</text>
        <text x="50" y="160" text-anchor="middle" font-size="6.5" font-weight="700" fill="${sauce.color}">${sauce.labelBottom}</text>
      </svg>
    `;
  }

  function syncUI() {
    const filledCount = selectedSauces.filter(Boolean).length;
    const remaining = 3 - filledCount;

    optionCards.forEach((card) => {
      const id = card.getAttribute("data-sauce-id");
      const isAlreadySelected = selectedSauces.some((s) => s && s.id === id);
      card.classList.toggle("is-selected", isAlreadySelected);
    });

    if (remaining === 0) {
      submitBtn.disabled = false;
      if (btnFront) btnFront.textContent = "SEPETE EKLE 150 TL";
    } else {
      submitBtn.disabled = true;
      if (btnFront) btnFront.textContent = `${remaining} TANE DAHA EKLE`;
    }
  }

  optionCards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-sauce-id");
      if (selectedSauces.some((s) => s && s.id === id)) return;

      const emptyIndex = selectedSauces.findIndex((s) => s === null);
      if (emptyIndex === -1) return;

      const sauce = {
        id,
        name: card.getAttribute("data-sauce-name"),
        color: card.getAttribute("data-sauce-color"),
        labelTop: card.getAttribute("data-label-top"),
        labelBottom: card.getAttribute("data-label-bottom"),
      };

      selectedSauces[emptyIndex] = sauce;
      const slot = slots[emptyIndex];
      const bottleContainer = slot.querySelector(".slot-filled-bottle");

      slot.style.setProperty("--slot-color", sauce.color);
      bottleContainer.innerHTML = createBottleSvg(sauce);
      slot.classList.remove("is-removing");
      slot.classList.add("is-filled");

      syncUI();
    });
  });

  slots.forEach((slot, index) => {
    const removeBtn = slot.querySelector(".slot-remove-btn");
    if (!removeBtn) return;

    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!selectedSauces[index]) return;

      slot.classList.add("is-removing");
      setTimeout(() => {
        selectedSauces[index] = null;
        slot.classList.remove("is-filled", "is-removing");
        slot.querySelector(".slot-filled-bottle").innerHTML = "";
        syncUI();
      }, 250);
    });
  });

  submitBtn.addEventListener("click", () => {
    if (selectedSauces.some((s) => s === null)) return;
    const names = selectedSauces.map((s) => s.name).join(", ");
    const tempBtn = document.createElement("button");
    tempBtn.className = "add-to-cart d-none";
    tempBtn.setAttribute("data-id", `ozel-3lu-paket-${selectedSauces.map((s) => s.id).join("-")}`);
    tempBtn.setAttribute("data-name", `Özel 3'lü Paket (${names})`);
    tempBtn.setAttribute("data-price", "150");
    document.body.appendChild(tempBtn);
    tempBtn.click();
    tempBtn.remove();
  });

  syncUI();
});


// =====================================================
// HİKAYE & KAYDIRMALI KILAVUZ BÖLÜMÜ (01 - 03)
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("story-guide");
  const track = document.getElementById("storyTrack");
  const garlic = document.getElementById("storyGarlic");
  const revbene = document.getElementById("revbeneOverlay");
  if (!section || !track) return;

  function updateStoryScroll() {
    const rect = section.getBoundingClientRect();
    const totalScrollable = section.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
    const progress = scrolled / totalScrollable; // 0 -> 1

    // 1. Seçenekler ekrana tam oturduktan sonra (progress > 0.18) sağdan sola kayma başlar
    const horizontalProgress = progress <= 0.18 ? 0 : (progress - 0.18) / 0.82;
    const maxShift = window.innerWidth * 2;
    const translateX = -horizontalProgress * maxShift;
    track.style.transform = `translate3d(${translateX.toFixed(1)}px, 0, 0)`;

    // 2. Sarımsak dikey hareketi: yukarı kaydırınca az bir şey yukarı çıkar, aşağı kaydırınca eski yerine döner
    if (garlic) {
      const garlicY = -55 + progress * 55;
      garlic.style.transform = `translate(-50%, calc(-50% + ${garlicY.toFixed(1)}px))`;
    }

    // 3. 3. bölüm alanına girildiğinde REVBENE aşağıdan yukarıya yükselir, devamında sol köşede WEBS belirir
    if (revbene) {
      if (progress >= 0.78) {
        revbene.classList.add("is-visible");
        const subProgress = Math.min((progress - 0.78) / 0.22, 1);
        const yOffset = -56 + subProgress * 14; // kaydırma esnasında aşağıya doğru hareket ederek metnin üzerine biner
        revbene.style.transform = `translate(-50%, ${yOffset.toFixed(1)}%) rotate(-1.5deg)`;
        revbene.classList.toggle("show-webs", progress >= 0.9);
      } else {
        revbene.classList.remove("is-visible", "show-webs");
        revbene.style.transform = "translate(-50%, 160%) rotate(-1.5deg)";
      }
    }
  }

  window.addEventListener("scroll", updateStoryScroll, { passive: true });
  window.addEventListener("resize", updateStoryScroll, { passive: true });
  updateStoryScroll();
});
