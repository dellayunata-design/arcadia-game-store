/* ============================================================
   ARCADIA GAME STORE - Script utama
   Fitur: navbar, dropdown, keranjang (localStorage), register,
   login, filter produk, top up, countdown, FAQ, toast, dll.
   ============================================================ */

"use strict";

/* ---------- Util ---------- */

const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(n);

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  set(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  },
  del(key) {
    localStorage.removeItem(key);
  }
};

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

const inisial = (nama) =>
  nama
    .split(" ")
    .slice(0, 2)
    .map((k) => k[0])
    .join("")
    .toUpperCase();

const ALL_ITEMS = [].concat(
  typeof PRODUCTS !== "undefined" ? PRODUCTS : [],
  typeof VOUCHERS !== "undefined" ? VOUCHERS : []
);

/* ---------- Toast ---------- */

function toast(pesan, tipe) {
  let wrap = $("#toastWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "toastWrap";
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = "toast" + (tipe === "err" ? " err" : "");
  const icon =
    tipe === "err"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
  el.innerHTML = icon + "<span>" + pesan + "</span>";
  wrap.appendChild(el);
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 350);
  }, 2600);
}

/* ---------- Keranjang ---------- */

let cart = store.get("arcadia_cart", []);

function saveCart() {
  store.set("arcadia_cart", cart);
  updateBadge();
  renderCart();
}

function updateBadge(pulse) {
  const badge = $("#cartCount");
  if (!badge) return;
  const total = cart.reduce((acc, it) => acc + it.qty, 0);
  badge.textContent = total;
  if (pulse) {
    badge.classList.remove("pulse");
    void badge.offsetWidth;
    badge.classList.add("pulse");
  }
}

function addToCart(id) {
  const item = ALL_ITEMS.find((p) => p.id === id);
  if (!item) return;
  const ada = cart.find((c) => c.id === id);
  if (ada) {
    ada.qty += 1;
  } else {
    cart.push({
      id: item.id,
      nama: item.nama,
      harga: item.harga,
      g1: item.g1,
      g2: item.g2,
      qty: 1
    });
  }
  saveCart();
  updateBadge(true);
  toast(item.nama + " masuk keranjang");
}

function renderCart() {
  const wrap = $("#cartItems");
  if (!wrap) return;
  if (cart.length === 0) {
    wrap.innerHTML =
      '<div class="cart-empty"><p>Keranjang kamu masih kosong.</p><p>Yuk, jelajahi game seru di ARCADIA!</p></div>';
  } else {
    wrap.innerHTML = cart
      .map(
        (it) => `
      <div class="cart-item">
        <div class="cart-thumb" style="--g1:${it.g1};--g2:${it.g2}">${inisial(it.nama)}</div>
        <div>
          <h6>${it.nama}</h6>
          <div class="ci-price">${rupiah(it.harga)}</div>
          <div class="qty-row">
            <button class="qty-btn" data-qty="-1" data-id="${it.id}" aria-label="Kurangi">-</button>
            <span class="qty-val">${it.qty}</span>
            <button class="qty-btn" data-qty="1" data-id="${it.id}" aria-label="Tambah">+</button>
          </div>
        </div>
        <button class="rm-btn" data-remove="${it.id}" aria-label="Hapus item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>`
      )
      .join("");
  }
  const totalEl = $("#cartTotal");
  if (totalEl) {
    const total = cart.reduce((acc, it) => acc + it.harga * it.qty, 0);
    totalEl.textContent = rupiah(total);
  }
}

function openCart() {
  $("#cartDrawer") && $("#cartDrawer").classList.add("open");
  $("#cartOverlay") && $("#cartOverlay").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("#cartDrawer") && $("#cartDrawer").classList.remove("open");
  $("#cartOverlay") && $("#cartOverlay").classList.remove("show");
  document.body.style.overflow = "";
}

/* ---------- Sesi / Auth ---------- */

function getSession() {
  return store.get("arcadia_session", null);
}

function setupUserMenu() {
  const li = $("#menuRegister");
  if (!li) return;
  const user = getSession();
  if (!user) return;
  const namaDepan = user.nama.split(" ")[0];
  li.innerHTML = `
    <a href="register.html#member" class="nav-link">
      <svg style="width:17px;height:17px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      ${namaDepan}
      <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
    </a>
    <ul class="submenu">
      <li><a href="register.html#member">Status: Member Aktif</a></li>
      <li><a href="produk.html">Lanjut Belanja</a></li>
      <li><a href="#" id="logoutBtn">Keluar</a></li>
    </ul>`;
  const logout = $("#logoutBtn");
  if (logout) {
    logout.addEventListener("click", (e) => {
      e.preventDefault();
      store.del("arcadia_session");
      toast("Kamu berhasil keluar. Sampai jumpa!");
      setTimeout(() => window.location.reload(), 900);
    });
  }
}

/* ---------- Render kartu game ---------- */

function cardHTML(p, delay) {
  const label = KATEGORI_LABEL[p.kategori] || "Game";
  const diskon = p.hargaCoret
    ? Math.round((1 - p.harga / p.hargaCoret) * 100)
    : 0;
  return `
  <article class="game-card reveal" style="transition-delay:${delay || 0}ms">
    <div class="cover" style="--g1:${p.g1};--g2:${p.g2}">
      ${p.badge ? `<span class="badge-tag">${p.badge}</span>` : ""}
      ${diskon ? `<span class="off-tag">-${diskon}%</span>` : ""}
      <span class="cover-initial">${inisial(p.nama)}</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="cat-chip">${label}</span>
        <span class="rating">
          <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          ${p.rating.toFixed(1)}
        </span>
      </div>
      <h3>${p.nama}</h3>
      <p class="genre">${p.genre}</p>
      <div class="price-row">
        <div class="prices">
          ${p.hargaCoret ? `<s>${rupiah(p.hargaCoret)}</s>` : ""}
          <strong>${rupiah(p.harga)}</strong>
        </div>
        <button class="btn-add" data-add="${p.id}">+ Keranjang</button>
      </div>
    </div>
  </article>`;
}

function renderGrid(el, list) {
  if (!el) return;
  if (list.length === 0) {
    el.innerHTML =
      '<div class="empty-state"><p>Tidak ada game yang cocok dengan pencarianmu.</p></div>';
    return;
  }
  el.innerHTML = list.map((p, i) => cardHTML(p, (i % 4) * 70)).join("");
  observeReveal(el);
}

/* ---------- Reveal on scroll ---------- */

let revealObserver = null;

function observeReveal(root) {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal", root).forEach((el) => el.classList.add("show"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("show");
            revealObserver.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  $$(".reveal", root).forEach((el) => revealObserver.observe(el));
}

/* ---------- Halaman: Beranda ---------- */

function initBeranda() {
  const promoGrid = $("#promoGrid");
  if (!promoGrid) return;
  renderGrid(promoGrid, PRODUCTS.filter((p) => p.hargaCoret));
  renderGrid($("#terbaruGrid"), PRODUCTS.filter((p) => p.badge === "Baru"));
  renderGrid($("#terlarisGrid"), PRODUCTS.filter((p) => p.badge === "Terlaris"));
}

/* ---------- Halaman: Produk ---------- */

const filterState = { kategori: "semua", cari: "", sort: "default" };

function applyFilter() {
  const grid = $("#produkGrid");
  if (!grid) return;
  let list = PRODUCTS.slice();
  if (filterState.kategori !== "semua") {
    list = list.filter((p) => p.kategori === filterState.kategori);
  }
  if (filterState.cari) {
    const q = filterState.cari.toLowerCase();
    list = list.filter(
      (p) =>
        p.nama.toLowerCase().includes(q) || p.genre.toLowerCase().includes(q)
    );
  }
  if (filterState.sort === "murah") list.sort((a, b) => a.harga - b.harga);
  if (filterState.sort === "mahal") list.sort((a, b) => b.harga - a.harga);
  if (filterState.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  renderGrid(grid, list);
  const count = $("#resultCount");
  if (count) count.textContent = "Menampilkan " + list.length + " game";
}

function setKategoriFromHash() {
  const map = { "#pc": "pc", "#konsol": "konsol", "#mobile": "mobile" };
  const target = map[window.location.hash];
  if (!target) return;
  filterState.kategori = target;
  $$(".chip[data-filter]").forEach((c) =>
    c.classList.toggle("active", c.dataset.filter === target)
  );
  applyFilter();
}

function initProduk() {
  const grid = $("#produkGrid");
  if (!grid) return;
  applyFilter();
  setKategoriFromHash();
  window.addEventListener("hashchange", setKategoriFromHash);

  $$(".chip[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".chip[data-filter]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      filterState.kategori = chip.dataset.filter;
      applyFilter();
    });
  });

  const search = $("#searchInput");
  if (search) {
    search.addEventListener("input", () => {
      filterState.cari = search.value.trim();
      applyFilter();
    });
  }

  const sort = $("#sortSelect");
  if (sort) {
    sort.addEventListener("change", () => {
      filterState.sort = sort.value;
      applyFilter();
    });
  }
}

/* ---------- Halaman: Layanan ---------- */

const topupState = { nominal: null };

function initLayanan() {
  const topupForm = $("#topupForm");
  if (!topupForm) return;

  const select = $("#topupGame");
  PRODUCTS.filter((p) => p.kategori === "mobile").forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.nama;
    select.appendChild(opt);
  });

  const nomWrap = $("#nominals");
  nomWrap.innerHTML = NOMINALS.map(
    (n) => `
    <button type="button" class="nominal" data-nominal="${n.id}">
      <strong>${n.label}</strong>
      <span>${rupiah(n.harga)}</span>
    </button>`
  ).join("");

  function updateSummary() {
    const n = NOMINALS.find((x) => x.id === topupState.nominal);
    const fee = n ? 1000 : 0;
    $("#sumNominal").textContent = n ? n.label : "-";
    $("#sumHarga").textContent = n ? rupiah(n.harga) : "-";
    $("#sumFee").textContent = n ? rupiah(fee) : "-";
    $("#sumTotal").textContent = n ? rupiah(n.harga + fee) : "-";
  }

  nomWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".nominal");
    if (!btn) return;
    $$(".nominal", nomWrap).forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    topupState.nominal = btn.dataset.nominal;
    updateSummary();
  });

  topupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const playerId = $("#playerId").value.trim();
    if (!playerId) {
      toast("Isi dulu ID Player kamu", "err");
      $("#playerId").focus();
      return;
    }
    if (!topupState.nominal) {
      toast("Pilih dulu nominal top up", "err");
      return;
    }
    const n = NOMINALS.find((x) => x.id === topupState.nominal);
    toast("Top up " + n.label + " berhasil diproses!");
    topupForm.reset();
    $$(".nominal").forEach((b) => b.classList.remove("active"));
    topupState.nominal = null;
    updateSummary();
  });

  /* Voucher */
  const vGrid = $("#voucherGrid");
  if (vGrid) {
    vGrid.innerHTML = VOUCHERS.map(
      (v, i) => `
      <article class="game-card reveal" style="transition-delay:${i * 80}ms">
        <div class="cover" style="--g1:${v.g1};--g2:${v.g2}">
          <span class="cover-initial">${rupiah(v.harga).replace(",00", "").replace("Rp", "")}</span>
        </div>
        <div class="card-body">
          <div class="card-meta"><span class="cat-chip">Voucher</span></div>
          <h3>${v.nama}</h3>
          <p class="genre">${v.bonus}</p>
          <div class="price-row">
            <div class="prices"><strong>${rupiah(v.harga)}</strong></div>
            <button class="btn-add" data-add="${v.id}">+ Keranjang</button>
          </div>
        </div>
      </article>`
    ).join("");
    observeReveal(vGrid);
  }

  /* Pre-order */
  const poGrid = $("#preorderGrid");
  if (poGrid) {
    poGrid.innerHTML = PREORDERS.map(
      (po, i) => `
      <article class="game-card po-card reveal" style="transition-delay:${i * 80}ms">
        <div class="cover" style="--g1:${po.g1};--g2:${po.g2}">
          <span class="cover-initial">${inisial(po.nama)}</span>
        </div>
        <div class="card-body">
          <div class="card-meta"><span class="cat-chip">Pre-Order</span></div>
          <h3>${po.nama}</h3>
          <p class="genre">${po.genre}</p>
          <div class="countdown" data-release="${po.rilis}">
            <div class="count-box"><strong class="cd-d">0</strong><span>Hari</span></div>
            <div class="count-box"><strong class="cd-h">0</strong><span>Jam</span></div>
            <div class="count-box"><strong class="cd-m">0</strong><span>Menit</span></div>
            <div class="count-box"><strong class="cd-s">0</strong><span>Detik</span></div>
          </div>
          <p class="release-date">Rilis: ${po.rilisLabel}</p>
        </div>
      </article>`
    ).join("");
    observeReveal(poGrid);
    startCountdowns();
  }
}

function startCountdowns() {
  const els = $$(".countdown[data-release]");
  if (els.length === 0) return;
  function tick() {
    const now = Date.now();
    els.forEach((el) => {
      const target = new Date(el.dataset.release).getTime();
      let diff = Math.max(0, target - now);
      const d = Math.floor(diff / 86400000);
      diff -= d * 86400000;
      const h = Math.floor(diff / 3600000);
      diff -= h * 3600000;
      const m = Math.floor(diff / 60000);
      diff -= m * 60000;
      const s = Math.floor(diff / 1000);
      el.querySelector(".cd-d").textContent = d;
      el.querySelector(".cd-h").textContent = h;
      el.querySelector(".cd-m").textContent = m;
      el.querySelector(".cd-s").textContent = s;
    });
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- Halaman: Tentang (FAQ + kontak) ---------- */

function initTentang() {
  $$(".faq-item").forEach((item) => {
    const q = $(".faq-q", item);
    const a = $(".faq-a", item);
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      $$(".faq-item").forEach((it) => {
        it.classList.remove("open");
        $(".faq-a", it).style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = $("#cNama").value.trim();
      const email = $("#cEmail").value.trim();
      const pesan = $("#cPesan").value.trim();
      if (nama.length < 3) return toast("Nama minimal 3 karakter", "err");
      if (!isEmail(email)) return toast("Format email tidak valid", "err");
      if (pesan.length < 10) return toast("Pesan minimal 10 karakter", "err");
      toast("Pesan terkirim! Tim kami akan balas maksimal 1x24 jam.");
      contactForm.reset();
    });
  }
}

/* ---------- Halaman: Register / Login ---------- */

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function fieldError(input, errId, show, msg) {
  const err = $(errId);
  if (!err) return;
  if (show) {
    input.classList.add("invalid");
    err.textContent = msg;
    err.classList.add("show");
  } else {
    input.classList.remove("invalid");
    err.classList.remove("show");
  }
}

function initAuth() {
  const regForm = $("#registerForm");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = $("#regNama");
      const email = $("#regEmail");
      const pass = $("#regPass");
      const pass2 = $("#regPass2");
      const setuju = $("#regSetuju");
      let ok = true;

      fieldError(nama, "#errNama", nama.value.trim().length < 3, "Nama lengkap minimal 3 karakter.");
      if (nama.value.trim().length < 3) ok = false;

      fieldError(email, "#errEmail", !isEmail(email.value.trim()), "Format email tidak valid. Contoh: nama@email.com");
      if (!isEmail(email.value.trim())) ok = false;

      fieldError(pass, "#errPass", pass.value.length < 6, "Password minimal 6 karakter.");
      if (pass.value.length < 6) ok = false;

      fieldError(pass2, "#errPass2", pass2.value !== pass.value || pass2.value === "", "Konfirmasi password tidak sama.");
      if (pass2.value !== pass.value || pass2.value === "") ok = false;

      if (!setuju.checked) {
        toast("Centang dulu persetujuan syarat dan ketentuan", "err");
        ok = false;
      }
      if (!ok) return;

      const users = store.get("arcadia_users", []);
      if (users.some((u) => u.email === email.value.trim().toLowerCase())) {
        fieldError(email, "#errEmail", true, "Email ini sudah terdaftar. Silakan login.");
        return;
      }

      const user = {
        nama: nama.value.trim(),
        email: email.value.trim().toLowerCase(),
        pass: pass.value
      };
      users.push(user);
      store.set("arcadia_users", users);
      store.set("arcadia_session", { nama: user.nama, email: user.email });
      toast("Akun berhasil dibuat! Selamat datang, " + user.nama.split(" ")[0]);
      regForm.reset();
      setTimeout(() => window.location.reload(), 1200);
    });
  }

  const loginForm = $("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#logEmail");
      const pass = $("#logPass");

      fieldError(email, "#errLogEmail", !isEmail(email.value.trim()), "Format email tidak valid.");
      if (!isEmail(email.value.trim())) return;

      const users = store.get("arcadia_users", []);
      const user = users.find(
        (u) => u.email === email.value.trim().toLowerCase() && u.pass === pass.value
      );
      if (!user) {
        fieldError(pass, "#errLogPass", true, "Email atau password salah. Belum punya akun? Daftar dulu.");
        return;
      }
      fieldError(pass, "#errLogPass", false);
      store.set("arcadia_session", { nama: user.nama, email: user.email });
      toast("Login berhasil! Halo lagi, " + user.nama.split(" ")[0]);
      setTimeout(() => window.location.reload(), 1200);
    });
  }

  $$(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = $("#" + btn.dataset.target);
      if (!input) return;
      const isPass = input.type === "password";
      input.type = isPass ? "text" : "password";
      btn.textContent = isPass ? "SEMBUNYIKAN" : "LIHAT";
    });
  });
}

/* ---------- Partikel hero ---------- */

function initParticles() {
  const cv = $("#particles");
  if (!cv) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = cv.getContext("2d");
  let W, H, dots;

  function resize() {
    W = cv.width = cv.offsetWidth;
    H = cv.height = cv.offsetHeight;
  }

  function makeDots() {
    const jumlah = Math.min(80, Math.floor((W * H) / 16000));
    dots = Array.from({ length: jumlah }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.6,
      c: Math.random() > 0.5 ? "0,229,255" : "124,77,255"
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach((d) => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > W) d.vx *= -1;
      if (d.y < 0 || d.y > H) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + d.c + ",0.7)";
      ctx.fill();
    });
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = "rgba(0,229,255," + 0.12 * (1 - dist / 130) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }

  resize();
  makeDots();
  frame();
  window.addEventListener("resize", () => {
    resize();
    makeDots();
  });
}

/* ---------- Navbar umum ---------- */

function initNavbar() {
  const navbar = $(".navbar");
  window.addEventListener("scroll", () => {
    navbar && navbar.classList.toggle("scrolled", window.scrollY > 10);
    const toTop = $("#toTop");
    toTop && toTop.classList.toggle("show", window.scrollY > 600);
  });

  const burger = $("#hamburger");
  const menu = $("#navMenu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    });
  }

  /* Di layar kecil: klik menu utama membuka submenu dulu */
  $$(".dropdown > .nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth > 900) return;
      e.preventDefault();
      const li = link.parentElement;
      const wasOpen = li.classList.contains("open");
      $$(".dropdown").forEach((d) => d.classList.remove("open"));
      if (!wasOpen) li.classList.add("open");
    });
  });

  /* Tutup menu mobile setelah pilih submenu */
  $$(".submenu a").forEach((a) => {
    a.addEventListener("click", () => {
      if (menu) menu.classList.remove("open");
      document.body.style.overflow = "";
    });
  });

  const toTop = $("#toTop");
  if (toTop) {
    toTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }
}

/* ---------- Checkout ---------- */

function initCartUI() {
  const cartBtn = $("#cartBtn");
  cartBtn && cartBtn.addEventListener("click", openCart);
  const closeBtn = $("#closeCart");
  closeBtn && closeBtn.addEventListener("click", closeCart);
  const overlay = $("#cartOverlay");
  overlay && overlay.addEventListener("click", closeCart);

  const checkoutBtn = $("#checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        toast("Keranjang masih kosong", "err");
        return;
      }
      if (!getSession()) {
        toast("Login dulu sebelum checkout ya", "err");
        setTimeout(() => {
          window.location.href = "register.html#login";
        }, 1300);
        return;
      }
      const orderId =
        "ARC-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      $("#orderId").textContent = orderId;
      cart = [];
      saveCart();
      closeCart();
      $("#checkoutModal").classList.add("show");
    });
  }

  const closeModal = $("#closeModal");
  if (closeModal) {
    closeModal.addEventListener("click", () =>
      $("#checkoutModal").classList.remove("show")
    );
  }
}

/* ---------- Newsletter ---------- */

function initNewsletter() {
  $$(".news-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("input", form);
      if (!isEmail(input.value.trim())) {
        toast("Masukkan email yang valid dulu ya", "err");
        return;
      }
      toast("Berhasil berlangganan info promo ARCADIA!");
      form.reset();
    });
  });
}

/* ---------- Delegasi klik global ---------- */

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }
  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const item = cart.find((c) => c.id === qtyBtn.dataset.id);
    if (item) {
      item.qty += parseInt(qtyBtn.dataset.qty, 10);
      if (item.qty <= 0) cart = cart.filter((c) => c.id !== item.id);
      saveCart();
    }
    return;
  }
  const rmBtn = e.target.closest("[data-remove]");
  if (rmBtn) {
    cart = cart.filter((c) => c.id !== rmBtn.dataset.remove);
    saveCart();
    toast("Item dihapus dari keranjang");
  }
});

/* ---------- Init ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initCartUI();
  setupUserMenu();
  updateBadge();
  renderCart();
  initParticles();
  initBeranda();
  initProduk();
  initLayanan();
  initTentang();
  initAuth();
  initNewsletter();
  observeReveal(document);
});
