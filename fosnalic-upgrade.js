(function () {
  const DEV_EMAIL = "possyshad@gmail.com";
  const SUPABASE_URL = "https://lqqbvzttjstchkjfajwj.supabase.co";
  const SUPABASE_KEY = "sb_publishable_OD5wXFcYixFPoaQuRXcMoA_DIBcjRM7";

  const TIER_INFO = {
    diamond: {
      label: "Diamond",
      icon: "fa-gem",
      color: "#0284C7",
      bg: "linear-gradient(135deg,#E0F2FE,#BAE6FD)",
      desc: "Top-tier spotlight, priority placement, dedicated showcase section, and highest buyer trust.",
      perks: [
        "#1 placement in Diamond section",
        "Custom storefront frame",
        "Unlocked via 20-referral offer or admin"
      ]
    },
    gold: {
      label: "Gold",
      icon: "fa-crown",
      color: "#B45309",
      bg: "linear-gradient(135deg,#FEF3C7,#FDE68A)",
      desc: "Featured Gold section, strong search boost, and referral reward eligibility.",
      perks: [
        "Featured Gold section",
        "Ranked above Star & standard listings",
        "Unlocked via referrals or admin"
      ]
    },
    star: {
      label: "Star",
      icon: "fa-star",
      color: "#15803D",
      bg: "linear-gradient(135deg,#DCFCE7,#BBF7D0)",
      desc: "Entry boost tier with highlighted cards and rising-seller visibility.",
      perks: [
        "Dedicated Star section",
        "Card highlight tag",
        "Ideal for growing businesses"
      ]
    }
  };

  const TRUST_INFO = {
    verified: { label: "Verified", icon: "fa-circle-check", color: "#0284C7" },
    approved: { label: "Approved", icon: "fa-shield-check", color: "#16A34A" },
    trusted: { label: "Trusted", icon: "fa-award", color: "#7C3AED" }
  };

  function ensureStyles() {
    if (document.getElementById("fosnalicUpgradeStyle")) return;
    const s = document.createElement("style");
    s.id = "fosnalicUpgradeStyle";
    s.textContent = `
      .net-banner{display:none;position:fixed;top:0;left:0;right:0;z-index:200;background:#991B1B;color:#fff;padding:9px 14px;font-size:.84rem;font-weight:700;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.25)}
      .net-banner.show{display:block}
      .dev-fab{position:fixed;left:12px;bottom:68px;z-index:52;background:#131921;color:#fff;border:1px solid #FF9900;border-radius:20px;padding:7px 12px;font-size:.72rem;font-weight:800;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25)}
      .dev-fab i{color:#FF9900;margin-right:4px}
      .dev-modal{display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:300;align-items:center;justify-content:center;padding:14px}
      .dev-modal.open{display:flex}
      .dev-box{background:#fff;color:#0F1111;max-width:460px;width:100%;border-radius:14px;padding:20px}
      .dev-box input,.dev-box textarea{width:100%;padding:10px;border:1px solid #D5D9D9;border-radius:8px;margin-top:8px;font-family:inherit;font-size:.94rem}
      .trust-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:.68rem;font-weight:900;color:#fff;vertical-align:middle}
      .tier-guide-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:12px 0 16px}
      .tier-guide-card{border-radius:12px;padding:12px;border:1px solid transparent;font-size:.82rem;line-height:1.45}
      .sec-ad-banner{background:#fff;border:1px dashed #FF9900;border-radius:12px;padding:12px;margin:14px 0;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
      .sec-ad-banner img{width:68px;height:68px;object-fit:cover;border-radius:8px;flex-shrink:0}
      .sec-ad-banner .ad-body{flex:1;min-width:160px}
      .sec-ad-banner .ad-tag{font-size:.62rem;font-weight:900;text-transform:uppercase;color:#B45309;background:#FEF3C7;padding:2px 6px;border-radius:4px}
    `;
    document.head.appendChild(s);
  }

  function initNetworkGuard() {
    if (document.getElementById("netBanner")) return;
    const banner = document.createElement("div");
    banner.className = "net-banner";
    banner.id = "netBanner";
    banner.innerHTML = `<i class="fa-solid fa-wifi"></i> Connection interrupted - keeping this page open &amp; retrying when back online.`;
    document.body.prepend(banner);

    const sync = () => banner.classList.toggle("show", !navigator.onLine);
    window.addEventListener("offline", sync);
    window.addEventListener("online", () => {
      sync();
      window.dispatchEvent(new CustomEvent("fosnalic:reconnected"));
    });
    sync();

    window.addEventListener("unhandledrejection", (ev) => {
      const msg = String(ev.reason?.message || ev.reason || "");
      if (/fetch|network|offline|timeout|failed to load/i.test(msg) || !navigator.onLine) {
        ev.preventDefault();
        banner.classList.add("show");
      }
    });
  }

  function mountDevReporter(getClient) {
    if (document.getElementById("devFabBtn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "devFabBtn";
    btn.className = "dev-fab";
    btn.innerHTML = `<i class="fa-solid fa-bug"></i> Report Issue`;
    document.body.appendChild(btn);

    const modal = document.createElement("div");
    modal.className = "dev-modal";
    modal.id = "devReportModal";
    modal.innerHTML = `
      <div class="dev-box">
        <h3 style="margin-bottom:6px">Report Issue to Developer</h3>
        <p style="font-size:.82rem;color:#565959">Sent to <b>${DEV_EMAIL}</b> &amp; logged via secure RPC.</p>
        <input id="devEmailIn" type="email" placeholder="Your email (optional)">
        <textarea id="devMsgIn" rows="4" placeholder="Describe the bug, crash, or issue..."></textarea>
        <div id="devStatus" style="font-size:.8rem;margin-top:8px;font-weight:700"></div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button type="button" id="devSendBtn" style="flex:1;padding:11px;border:0;border-radius:8px;background:#00A651;color:#fff;font-weight:900;cursor:pointer">Send Report</button>
          <button type="button" id="devCloseBtn" style="padding:11px 14px;border:0;border-radius:8px;background:#EEF2F7;font-weight:800;cursor:pointer">Close</button>
        </div>
      </div>`;
    document.body.appendChild(modal);

    btn.onclick = () => {
      modal.querySelector("#devStatus").textContent = "";
      modal.classList.add("open");
    };
    modal.querySelector("#devCloseBtn").onclick = () => modal.classList.remove("open");
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.remove("open");
    };

    modal.querySelector("#devSendBtn").onclick = async () => {
      const msg = modal.querySelector("#devMsgIn").value.trim();
      const repEmail = modal.querySelector("#devEmailIn").value.trim() || null;
      const statusEl = modal.querySelector("#devStatus");
      const sendBtn = modal.querySelector("#devSendBtn");

      if (msg.length < 5) {
        statusEl.style.color = "#991B1B";
        statusEl.textContent = "Please write at least 5 characters.";
        return;
      }

      sendBtn.disabled = true;
      sendBtn.textContent = "Sending...";
      let rpcSaved = false;

      try {
        const sb = typeof getClient === "function" ? getClient() : null;
        if (sb && navigator.onLine) {
          const { error } = await sb.rpc("submit_developer_report", {
            p_reporter_email: repEmail,
            p_page_url: location.href,
            p_message: msg
          });
          if (!error) rpcSaved = true;
        }
      } catch (_) {}

      const mailto = `mailto:${DEV_EMAIL}?subject=${encodeURIComponent("Fosnalic Market Issue Report")}&body=${encodeURIComponent(
        `Page: ${location.href}\nEmail: ${repEmail || "N/A"}\n\n${msg}`
      )}`;
      statusEl.style.color = "#166534";
      statusEl.textContent = rpcSaved
        ? "Report saved! Opening email app..."
        : "Opening email app to send to developer...";
      window.location.href = mailto;
      modal.querySelector("#devMsgIn").value = "";
      sendBtn.disabled = false;
      sendBtn.textContent = "Send Report";
      setTimeout(() => modal.classList.remove("open"), 900);
    };
  }

  async function safeFetchIp() {
    if (!navigator.onLine) return "offline";
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 2500);
    try {
      const res = await fetch("https://api.ipify.org?format=json", { signal: ctrl.signal });
      const data = await res.json();
      return data.ip || "unknown";
    } catch (_) {
      return "unknown";
    } finally {
      clearTimeout(t);
    }
  }

  async function trackVisit(client) {
    if (!client || !navigator.onLine) return;
    try {
      const ip = await safeFetchIp();
      await client.rpc("log_site_visit", {
        p_ip_address: ip,
        p_page_path: location.pathname + location.search
      });
    } catch (_) {}
  }

  function youtubeEmbedUrl(url) {
    if (!url) return "";
    const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
    return m ? `https://www.youtube.com/embed/${m[1]}` : "";
  }

  function trustBadgeHtml(badge) {
    const info = TRUST_INFO[(badge || "").toLowerCase()];
    if (!info) return "";
    return `<span class="trust-pill" style="background:${info.color}"><i class="fa-solid ${info.icon}"></i> ${info.label}</span>`;
  }

  function tierGuideHtml() {
    return `<div class="tier-guide-grid">${Object.values(TIER_INFO).map((info) => `
      <div class="tier-guide-card" style="background:${info.bg};border-color:${info.color}">
        <b style="color:${info.color}"><i class="fa-solid ${info.icon}"></i> ${info.label} Privilege</b>
        <div style="margin-top:4px">${info.desc}</div>
      </div>`).join("")}</div>`;
  }

  function readCachedAd(key) {
    for (const store of [sessionStorage, localStorage]) {
      try {
        const raw = store.getItem(key);
        if (raw) return JSON.parse(raw);
      } catch (_) {}
    }
    return null;
  }

  function writeCachedAd(key, ad) {
    for (const store of [sessionStorage, localStorage]) {
      try {
        if (ad) store.setItem(key, JSON.stringify(ad));
        else store.removeItem(key);
      } catch (_) {}
    }
  }

  async function fetchSectionAdPublic(sectionKey) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    try {
      const url = `${SUPABASE_URL}/rest/v1/section_ads?select=title,body,image_url,target_url&section_key=eq.${encodeURIComponent(sectionKey)}&is_active=eq.true&order=created_at.desc&limit=1`;
      const res = await fetch(url, {
        signal: ctrl.signal,
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      return Array.isArray(rows) ? rows[0] || null : null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function renderSectionAd(client, sectionKey, containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;

    const cacheKey = `fosnalic_sec_ad_${sectionKey}`;
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const paint = (ad) => {
      if (!ad) return;
      el.innerHTML = `
        <div class="sec-ad-banner">
          ${ad.image_url ? `<img src="${esc(ad.image_url)}" alt="${esc(ad.title)}">` : ""}
          <div class="ad-body">
            <span class="ad-tag">Sponsored</span>
            <div style="font-weight:800;margin-top:2px">${esc(ad.title)}</div>${ad.body ? `<div style="font-size:.82rem;color:#565959">${esc(ad.body)}</div>` : ""}
          </div>
          ${ad.target_url ? `<a href="${esc(ad.target_url)}" target="_blank" rel="noopener" style="background:#FF9900;color:#111;padding:8px 12px;border-radius:8px;font-weight:800;font-size:.8rem;text-decoration:none">Open &rarr;</a>` : ""}
        </div>`;
    };

    const cached = readCachedAd(cacheKey);
    if (cached) paint(cached);

    if (!navigator.onLine) return;

    try {
      let ad = null;
      if (client) {
        const { data, error } = await client
          .from("section_ads")
          .select("title,body,image_url,target_url")
          .eq("section_key", sectionKey)
          .eq("is_active", true)
          .order("created_at", { ascending: false })
          .limit(1);
        if (!error && data) {
          ad = data[0] || null;
        } else {
          ad = await fetchSectionAdPublic(sectionKey);
        }
      } else {
        ad = await fetchSectionAdPublic(sectionKey);
      }

      if (!ad) {
        writeCachedAd(cacheKey, null);
        el.innerHTML = "";
        return;
      }
      writeCachedAd(cacheKey, ad);
      paint(ad);
    } catch (_) {
      try {
        const fallbackAd = await fetchSectionAdPublic(sectionKey);
        if (fallbackAd) {
          writeCachedAd(cacheKey, fallbackAd);
          paint(fallbackAd);
        }
      } catch (_) {}
    }
  }

  window.Fosnalic = {
    DEV_EMAIL,
    TIER_INFO,
    TRUST_INFO,
    ensureStyles,
    initNetworkGuard,
    mountDevReporter,
    trackVisit,
    youtubeEmbedUrl,
    trustBadgeHtml,
    tierGuideHtml,
    renderSectionAd
  };

  ensureStyles();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNetworkGuard);
  } else {
    initNetworkGuard();
  }
})();
