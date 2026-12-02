const API = "https://fortnite-api.com/v2/shop";
const USE_MOCK = false; // Load the live Fortnite Item Shop API.
const API_KEY = ""; // optional: free key from fortnite-api.com/profile (helps with rate limits)
const VBUCKS_ICON = "data:image/png;base64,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";
const CACHE_KEY = "shop_cache_v2";
const CACHE_HOURS = 3;

// Supabase setup: paste your Project URL and anon/public key here.
const SUPABASE_URL = "https://wnqbxjrsaifjhrugsjvx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_tFTA12wChX2DXa9YDlGXQA_WYyY2IO9";
const REACTION_OPTIONS = ["💩", "🔥", "❤️", "🥰"];
const REACTION_LABELS = { "💩": "Poop", "🔥": "Fire", "❤️": "Love", "🥰": "Adore" };
let supabaseClient = null;
let reactionCounts = {};
let myReactions = {};
let visitorId = "";
let reactionBusy = new Set();
let reactionsReady = false;

let items = [];

// ---- Sample data in the same shape as the real API ----
function mk(name, emoji, rarity, price, regular, isNew, id, type, ch, se) {
  const label = rarity[0].toUpperCase() + rarity.slice(1);
  return {
    finalPrice: price, regularPrice: regular || price,
    banner: isNew ? { value: "New", backendValue: "New" } : null,
    _emoji: emoji,
    brItems: [{ name, type: { value: type }, introduction: { chapter: String(ch), season: String(se) }, rarity: { value: rarity, displayValue: label },
      images: id ? { icon: "https://fortnite-api.com/images/cosmetics/br/" + id + "/icon.png" } : {}, shopHistory: isNew ? [] : ["x", "y"] }]
  };
}
const MOCK_DATA = { date: new Date().toISOString(), entries: [
  mk("Black Knight", "⚔️", "legendary", 2000, 2000, false, "cid_035_athena_commando_m_medieval", "outfit", 1, 2),
  mk("Raven", "🐦‍⬛", "legendary", 2000, 2000, false, "", "outfit", 1, 4),
  mk("Drift", "🦊", "legendary", 2000, 2000, true, "", "outfit", 1, 5),
  mk("Midas", "💰", "legendary", 2000, 2000, false, "", "outfit", 1, 9),
  mk("Skull Trooper", "💀", "epic", 1500, 1500, false, "cid_030_athena_commando_m_halloween", "outfit", 1, 1),
  mk("Peely", "🍌", "epic", 1500, 1500, true, "", "outfit", 1, 8),
  mk("Fishstick", "🐟", "epic", 1500, 1500, false, "", "outfit", 1, 7),
  mk("Catalyst", "🎨", "epic", 1500, 1500, true, "", "outfit", 2, 3),
  mk("Renegade Raider", "🪖", "rare", 1200, 1200, false, "cid_028_athena_commando_f", "outfit", 1, 1),
  mk("Jonesy", "🧢", "rare", 800, 1200, false, "", "outfit", 1, 1),
  mk("Ghoul Trooper", "🧟", "epic", 1500, 1500, false, "cid_029_athena_commando_f_halloween", "outfit", 1, 1),
  mk("Reaper", "🪓", "uncommon", 500, 500, false, "", "pickaxe", 1, 1),
  mk("Axecalibur", "🗡️", "epic", 1200, 1200, true, "", "pickaxe", 1, 2),
  mk("Floss", "🕺", "epic", 500, 500, false, "eid_floss", "emote", 1, 3),
  mk("Take the L", "🅻", "epic", 500, 500, false, "eid_takethel", "emote", 1, 5),
  mk("Orange Justice", "🍊", "rare", 300, 500, true, "eid_orangejustice", "emote", 1, 5),
  mk("Default Dance", "💃", "epic", 200, 500, false, "eid_dancemoves", "emote", 1, 1),
  mk("Umbrella", "☂️", "rare", 800, 800, false, "", "glider", 1, 1),
  mk("Mini Rocket", "🚀", "rare", 500, 500, false, "", "backpack", 2, 1),
  mk("Tiger Stripes", "🐯", "uncommon", 300, 300, false, "", "wrap", 1, 6)
]};


// Fortnite's daily Item Shop refresh is at 00:00 UTC.
function startShopCountdown() {
  const update = () => {
    const now = new Date();
    const nextReset = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0);
    let remaining = Math.max(0, nextReset - now.getTime());
    const hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const set = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(value).padStart(2, "0");
    };
    set("countHours", hours);
    set("countMinutes", minutes);
    set("countSeconds", seconds);
  };
  update();
  setInterval(update, 1000);
}

// Use cached data if still fresh, otherwise fetch from the API
async function loadShop() {
  if (USE_MOCK) return MOCK_DATA;
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.time < CACHE_HOURS * 3600 * 1000) {
      return cached.data;
    }
  } catch (e) {}
  const res = await fetch(API, API_KEY ? { headers: { Authorization: API_KEY } } : {});
  let json;
  try { json = await res.json(); } catch (e) { throw new Error("Bad response (HTTP " + res.status + ")"); }
  if (!res.ok || !json.data) {
    throw new Error("API returned HTTP " + res.status + (json && json.error ? ": " + json.error : ""));
  }
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: json.data }));
  } catch (e) {}
  return json.data;
}

// Preserve the named storefront section supplied by Fortnite's shop API.
function shopSection(entry) {
  const section = entry && entry.section;
  const layout = entry && entry.layout;
  return (section && (section.name || section.displayName || section.id)) ||
    (layout && (layout.name || layout.displayName || layout.id)) || "Other";
}

// Convert every shop entry and every item inside it into display cards.
function parse(data) {
  const out = [];
  const entries = Array.isArray(data && data.entries) ? data.entries : [];

  for (const e of entries) {
    // Bundles are separate shop offers and should have their own card.
    if (e.bundle) {
      const b = e.bundle;
      out.push({
        uid: "shop-item-" + out.length, reactionKey: "bundle:" + String(b.name || e.offerId || "Bundle").trim().toLowerCase(), itemId: e.offerId || "", name: b.name || "Bundle", section: shopSection(e),
        leaveAt: e.outDate || e.offerDates?.out || e.endDate || null,
        img: b.image || (e.newDisplayAsset && e.newDisplayAsset.renderImages && e.newDisplayAsset.renderImages[0] && e.newDisplayAsset.renderImages[0].image) || "",
        rarity: "other", isNew: false, type: "bundle", ch: 0, se: 0, season: "", description: b.description || b.info || "",
        emoji: "🎁", rarityLabel: "Bundle", price: e.finalPrice || 0, regular: e.regularPrice || 0
      });
    }

    // An offer can contain multiple cosmetics; do not silently drop all but the first.
    const cosmetics = Array.isArray(e.brItems) ? e.brItems : [];
    for (const br of cosmetics) {
      const name = br.name || "Fortnite Item";
      const img = (br.images && (br.images.icon || br.images.smallIcon || br.images.featured)) ||
        (e.newDisplayAsset && e.newDisplayAsset.renderImages && e.newDisplayAsset.renderImages[0] && e.newDisplayAsset.renderImages[0].image) || "";
      const rarity = ((br.rarity && br.rarity.value) || "common").toLowerCase();
      const bannerText = ((e.banner && (e.banner.backendValue || e.banner.value)) || "").toLowerCase();
      const hist = br.shopHistory;
      const tv = (br.type && br.type.value) || "other";
      const intro = br.introduction || {};
      const chRaw = String(intro.chapter || "").trim();
      const seasonRaw = String(intro.season || "").trim();
      const ch = Number.parseInt(chRaw.replace(/[^0-9]/g, ""), 10) || 0;
      // Fortnite's API uses Roman numerals for some legacy seasons (e.g. Season X).
      const roman = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12 };
      const seasonToken = seasonRaw.replace(/^season\s*/i, "").trim().toUpperCase();
      const se = Number.parseInt(seasonToken, 10) || roman[seasonToken] || 0;
      const seasonLabel = se ? "C" + (ch || 1) + " S" + (seasonToken in roman ? seasonToken : se) : "";
      out.push({
        uid: "shop-item-" + out.length, reactionKey: br.id ? "cosmetic:" + br.id : "cosmetic-name:" + name.trim().toLowerCase(), itemId: br.id || "", name, img, rarity, section: shopSection(e),
        leaveAt: e.outDate || e.offerDates?.out || e.endDate || null,
        isNew: bannerText === "new" || (Array.isArray(hist) && hist.length <= 1),
        type: tv.toLowerCase(), ch, se,
        season: seasonLabel, description: br.description || "",
        emoji: "🎮",
        rarityLabel: (br.rarity && br.rarity.displayValue) || "Common",
        // The offer price is repeated for cosmetics included in one offer.
        price: e.finalPrice || 0, regular: e.regularPrice || 0
      });
    }

    // Keep non-BR offers visible when the API supplies display artwork.
    if (!e.bundle && cosmetics.length === 0 && e.newDisplayAsset && e.newDisplayAsset.renderImages && e.newDisplayAsset.renderImages[0]) {
      const asset = e.newDisplayAsset.renderImages[0];
      out.push({
        uid: "shop-item-" + out.length, reactionKey: "offer:" + String(e.offerId || e.devName || "Shop Offer").trim().toLowerCase(), itemId: e.offerId || "", name: (e.devName || e.offerId || "Shop Offer").replace(/[_-]+/g, " "), section: shopSection(e),
        leaveAt: e.outDate || e.offerDates?.out || e.endDate || null,
        img: asset.image || "", rarity: "other", isNew: false,
        type: "other", ch: 0, se: 0, season: "", description: e.description || "", emoji: "🎮",
        rarityLabel: "Other", price: e.finalPrice || 0, regular: e.regularPrice || 0
      });
    }
  }
  return out;
}

async function initReactions() {
  if (!window.supabase || SUPABASE_URL.startsWith("YOUR_") || SUPABASE_ANON_KEY.startsWith("YOUR_")) {
    console.info("Fracture.gg reactions: add your Supabase URL and anon key in script.js to enable shared reactions.");
    return;
  }
  try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    let { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) {
      const { data, error } = await supabaseClient.auth.signInAnonymously();
      if (error) throw error;
      sessionData = { session: data.session };
    }
    visitorId = sessionData.session.user.id;
    await refreshReactions();
    // Keep counts in sync while the page is open (enable Realtime for this table in Supabase).
    supabaseClient.channel("fracture-reactions-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "item_reactions" }, () => refreshReactions())
      .subscribe();
  } catch (error) {
    console.error("Could not initialize reactions:", error.message || error);
    supabaseClient = null;
    updateReactionUI();
  }
}

async function refreshReactions() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient
    .from("item_reactions")
    .select("item_id,emoji,user_id");
  if (error) {
    console.error("Could not load reactions:", error.message);
    return;
  }
  const counts = {};
  const mine = {};
  for (const row of data || []) {
    if (!counts[row.item_id]) counts[row.item_id] = {};
    counts[row.item_id][row.emoji] = (counts[row.item_id][row.emoji] || 0) + 1;
    if (row.user_id === visitorId) mine[row.item_id] = row.emoji;
  }
  reactionCounts = counts;
  myReactions = mine;
  reactionsReady = true;
  updateReactionUI();
}

function reactionButtonsHTML(item) {
  const key = item.reactionKey || item.itemId || item.name;
  const counts = reactionCounts[key] || {};
  return `<div class="item-reactions" data-reaction-group="${escapeHTML(key)}" aria-label="Reactions">${REACTION_OPTIONS.map(emoji => {
    const selected = myReactions[key] === emoji;
    const count = counts[emoji] || 0;
    return `<button class="reaction-btn${selected ? " selected" : ""}" type="button" data-reaction="${emoji}" data-reaction-key="${escapeHTML(key)}" aria-label="${REACTION_LABELS[emoji]}: ${count}" aria-pressed="${selected}" title="${REACTION_LABELS[emoji]}"><span class="reaction-emoji">${emoji}</span><span class="reaction-count">${count}</span></button>`;
  }).join("")}</div>`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function updateReactionUI() {
  document.querySelectorAll(".item-reactions").forEach(group => {
    const key = group.dataset.reactionGroup;
    const counts = reactionCounts[key] || {};
    group.querySelectorAll(".reaction-btn").forEach(button => {
      const emoji = button.dataset.reaction;
      const selected = myReactions[key] === emoji;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.querySelector(".reaction-count").textContent = counts[emoji] || 0;
      button.disabled = !supabaseClient || !reactionsReady || reactionBusy.has(key);
      button.setAttribute("aria-label", `${REACTION_LABELS[emoji]}: ${counts[emoji] || 0}`);
    });
  });
}

async function toggleReaction(key, emoji) {
  if (!supabaseClient || reactionBusy.has(key)) return;
  reactionBusy.add(key);
  updateReactionUI();
  const current = myReactions[key];
  let result;
  if (current === emoji) {
    result = await supabaseClient.from("item_reactions").delete().eq("item_id", key).eq("user_id", visitorId);
  } else {
    result = await supabaseClient.from("item_reactions").upsert(
      { item_id: key, user_id: visitorId, emoji },
      { onConflict: "item_id,user_id" }
    );
  }
  reactionBusy.delete(key);
  if (result.error) {
    console.error("Could not save reaction:", result.error.message);
    updateReactionUI();
    return;
  }
  await refreshReactions();
}

function render() {
  const q = state.q, r = state.r, s = state.s, f = state.f, t = state.t, se = state.se;
  let list = items.filter(i =>
    (!q || i.name.toLowerCase().includes(q)) && (!r || i.rarity === r) && (f !== "new" || i.isNew) && (!t || i.type === t) && (!se || i.season === se));
  if (s === "high") list.sort((a, b) => b.price - a.price);
  if (s === "low") list.sort((a, b) => a.price - b.price);

  // Keep the API's original section order; filters and sorting apply within the visible result.
  const sections = new Map();
  for (const item of list) {
    const title = item.section || "Other";
    if (!sections.has(title)) sections.set(title, []);
    sections.get(title).push(item);
  }

  const cardHTML = (i, idx) => {
    const cls = ["legendary","epic","rare","uncommon","common"].includes(i.rarity) ? i.rarity : "other";
    return `<div class="item ${cls}" data-item-uid="${i.uid}" style="--d:${Math.min(idx, 24) * 40}ms">
      ${i.isNew ? '<span class="badge">NEW</span>' : ""}
      ${i.img ? `<img src="${i.img}" alt="${i.name}" loading="lazy" data-e="${i.emoji}" onerror="this.outerHTML='<div class=ph>'+this.dataset.e+'</div>'">` : `<div class="ph">${i.emoji}</div>`}
      <div class="info">
        <div class="name" title="${i.name}">${i.name}</div>
        <div class="rar">${i.rarityLabel}</div>
        <div class="leaves-countdown"><b>Leaves in</b><span class="timer" data-countdown="${i.leaveAt ? new Date(i.leaveAt).getTime() : ""}">${i.leaveAt ? "Calculating…" : "End time unavailable"}</span><span class="end-date">${i.leaveAt && Number.isFinite(new Date(i.leaveAt).getTime()) ? "Ends: " + new Date(i.leaveAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : ""}</span></div>
        <div class="price">${i.regular > i.price ? `<s>${i.regular.toLocaleString('en-US')}</s>` : ""}${i.price.toLocaleString('en-US')} <img class="vb" src="${VBUCKS_ICON}" alt="V-Bucks" onerror="this.outerHTML='<span class=vbf>V</span>'"></div>
        ${reactionButtonsHTML(i)}
        <button class="view-btn" type="button" data-view-item="${i.uid}">VIEW ITEM</button>
      </div></div>`;
  };

  const grid = document.getElementById("grid");
  let globalIndex = 0;
  grid.innerHTML = [...sections.entries()].map(([title, sectionItems]) => {
    const cards = sectionItems.map(item => cardHTML(item, globalIndex++)).join("");
    return `<section class="shop-section"><h2 class="section-title">${title}<span class="section-count">${sectionItems.length}</span></h2><div class="grid">${cards}</div></section>`;
  }).join("");

  const c = document.getElementById("count");
  c.textContent = list.length + (list.length === 1 ? " item" : " items");
  c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  document.getElementById("msg").textContent = list.length ? "" : "No results found";
  updateCountdowns();
  updateReactionUI();
}
function openItemModal(uid) {
  // Resolve by the stable ID attached to the exact rendered card, never by a filtered/sorted array index.
  const item = items.find(entry => entry.uid === uid);
  if (!item) return;
  const modal = $("itemModal"), content = $("modalContent");
  const safe = value => String(value ?? "—").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const cls = ["legendary","epic","rare","uncommon","common"].includes(item.rarity) ? item.rarity : "other";
  const season = item.season || "Not available";
  const art = item.img ? `<img class="modal-art" src="${safe(item.img)}" alt="${safe(item.name)}">` : `<div class="modal-art ph">${safe(item.emoji || "🎮")}</div>`;
  const description = String(item.description || "").trim() || "No description available.";
  content.innerHTML = `${art}<h2 class="modal-name" id="modalName">${safe(item.name)}</h2><div class="modal-rarity ${cls}">${safe(item.rarityLabel || "Item")}</div><div class="modal-details"><div class="modal-detail"><small>Type</small><strong>${safe(TYPE_LABELS[item.type] || item.type || "Other")}</strong></div><div class="modal-detail"><small>Introduced in</small><strong>${safe(season)}</strong></div><div class="modal-detail"><small>Shop section</small><strong>${safe(item.section || "Other")}</strong></div><div class="modal-detail"><small>Offer ID</small><strong>${safe(item.itemId || "Not available")}</strong></div></div><div class="modal-description"><small>Description</small><p>${safe(description)}</p></div><div class="modal-leaves"><small>Leaves in</small><strong data-countdown="${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? new Date(item.leaveAt).getTime() : ""}">${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? "Calculating…" : "End time unavailable"}</strong><span>${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? "Ends: " + safe(new Date(item.leaveAt).toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" })) : "The API did not provide an end time for this offer."}</span></div><div class="modal-price">${safe(Number(item.price || 0).toLocaleString("en-US"))} V-Bucks</div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  updateCountdowns();
  document.body.style.overflow = "hidden";
  $("modalClose").focus();
}
function updateCountdowns() {
  const now = Date.now();
  document.querySelectorAll("[data-countdown]").forEach(el => {
    const end = Number(el.dataset.countdown);
    if (!Number.isFinite(end) || end <= 0) return;
    let remaining = Math.max(0, Math.floor((end - now) / 1000));
    const days = Math.floor(remaining / 86400); remaining %= 86400;
    const hours = Math.floor(remaining / 3600); remaining %= 3600;
    const minutes = Math.floor(remaining / 60); const seconds = remaining % 60;
    el.textContent = end <= now ? "Offer ended" : `${days}d ${String(hours).padStart(2,"0")}h ${String(minutes).padStart(2,"0")}m ${String(seconds).padStart(2,"0")}s`;
  });
}

function closeItemModal() {
  const modal = $("itemModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

startShopCountdown();
initReactions();

async function init() {
  try {
    const data = await loadShop();
    items = parse(data);
    buildFilters();
    const d = data.date ? new Date(data.date) : new Date();
    document.getElementById("updated").textContent =
      "Last updated: " + d.toLocaleDateString("en-US") + " • " + items.length + " items • " + items.filter(i => i.isNew).length + " new";
    render();
  } catch (err) {
    document.getElementById("updated").textContent = "";
    try { localStorage.removeItem(CACHE_KEY); } catch (e) {}
    document.getElementById("msg").innerHTML =
      "Failed to load the shop.<br><small>" + String(err.message || err).replace(/</g, "&lt;") +
      "</small><br><br><button onclick=\"location.reload()\" style=\"padding:8px 16px;border-radius:8px;border:0;background:#7c5cff;color:#fff;font-size:1rem\">Retry</button>";
    console.error(err);
  }
}

const state = { q: "", r: "", f: "", s: "default", t: "", se: "" };
const $ = id => document.getElementById(id);

function ripple(el, e) {
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height);
  const sp = document.createElement("span");
  sp.className = "rip";
  sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  el.appendChild(sp);
  setTimeout(() => sp.remove(), 600);
}

function placeThumb() {
  const b = document.querySelector(".seg button.on"), t = $("thumb");
  t.style.width = b.offsetWidth + "px";
  t.style.transform = `translateX(${b.offsetLeft}px)`;
}

const TYPE_LABELS = { outfit: "Skin", pickaxe: "Pickaxe", emote: "Emote", glider: "Glider", backpack: "Back Bling", wrap: "Wrap", spray: "Spray", bundle: "Bundle", loadingscreen: "Loading Screen", music: "Music", contrail: "Contrail", toy: "Toy", emoji: "Emoji", pet: "Pet", instrument: "Instrument", car: "Car", track: "Jam Track", other: "Other" };
const TYPE_ORDER = ["bundle", "outfit", "pickaxe", "emote", "glider", "backpack", "wrap", "spray", "music", "loadingscreen", "contrail", "instrument", "car", "track", "toy", "emoji", "pet"];
const RARITIES = [["legendary", "Legendary", "#f0a030"], ["epic", "Epic", "#b44cff"], ["rare", "Rare", "#2fa8ff"], ["uncommon", "Uncommon", "#5fd13a"], ["common", "Common", "#9aa3b2"]];
const OPTS = { t: [], se: [], r: RARITIES.map(([v, l, c]) => ({ v, l, c })) };
const DD_NAMES = { t: "Type", se: "Season", r: "Rarity" };

function buildFilters() {
  const rank = t => TYPE_ORDER.indexOf(t) < 0 ? 99 : TYPE_ORDER.indexOf(t);
  const types = [...new Set(items.map(i => i.type))].sort((a, b) => rank(a) - rank(b));
  OPTS.t = types.map(t => ({ v: t, l: TYPE_LABELS[t] || t }));
  const seen = new Map();
  items.forEach(i => { if (i.season) seen.set(i.season, [i.ch, i.se]); });
  OPTS.se = [...seen.entries()]
    .sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1])
    .map(([value]) => ({ v: value, l: value }));
}

let openKey = null;
function closeMenu() {
  $("menu").classList.remove("open");
  document.querySelectorAll(".ddbtn").forEach(b => b.classList.remove("open"));
  openKey = null;
}
function openMenu(k, btn) {
  if (openKey === k) return closeMenu();
  closeMenu();
  const menu = $("menu");
  const opts = [{ v: "", l: "All " + DD_NAMES[k], all: true }].concat(OPTS[k]);
  menu.className = "menu" + (k === "se" ? " grid2" : "");
  menu.innerHTML = opts.map((o, i) =>
    `<button class="opt${o.all ? " all" : ""}${state[k] === o.v ? " sel" : ""}" data-v="${o.v}" style="--d:${i * 28}ms">` +
    (o.c ? `<span class="dot" style="--dc:${o.c}"></span>` : "") + `${o.l}<span class="chk">✓</span></button>`).join("");
  const wrap = $("filters").getBoundingClientRect(), r = btn.getBoundingClientRect();
  const w = Math.min(k === "se" ? 260 : 220, wrap.width);
  menu.style.width = w + "px";
  menu.style.left = Math.max(0, Math.min(r.left - wrap.left, wrap.width - w)) + "px";
  menu.style.top = (r.bottom - wrap.top + 2) + "px";
  void menu.offsetWidth;
  menu.classList.add("open");
  btn.classList.add("open");
  openKey = k;
}

function wire() {
  const search = $("search"), clear = $("clear");
  $("grid").addEventListener("click", e => {
    const reactionButton = e.target.closest("[data-reaction]");
    if (reactionButton) {
      e.preventDefault();
      e.stopPropagation();
      toggleReaction(reactionButton.dataset.reactionKey, reactionButton.dataset.reaction);
      return;
    }
    const button = e.target.closest("[data-view-item]");
    if (button) openItemModal(button.dataset.viewItem);
  });
  $("modalClose").addEventListener("click", closeItemModal);
  $("itemModal").addEventListener("click", e => { if (e.target === $("itemModal")) closeItemModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("itemModal").classList.contains("open")) closeItemModal(); });
  search.addEventListener("input", () => {
    state.q = search.value.trim().toLowerCase();
    clear.classList.toggle("show", !!search.value);
    render();
  });
  clear.addEventListener("click", () => {
    search.value = ""; state.q = ""; clear.classList.remove("show"); search.focus(); render();
  });
  document.querySelectorAll(".ddbtn").forEach(btn =>
    btn.addEventListener("click", e => { e.stopPropagation(); openMenu(btn.dataset.dd, btn); }));
  $("menu").addEventListener("click", e => {
    const o = e.target.closest(".opt");
    if (!o) return;
    const k = openKey;
    state[k] = o.dataset.v;
    document.querySelector('.ddbtn[data-dd="' + k + '"]').classList.toggle("active", state[k] !== "");
    closeMenu();
    render();
  });
  document.addEventListener("click", e => { if (openKey && !e.target.closest("#filters")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  $("newChip").addEventListener("click", e => {
    ripple(e.currentTarget, e);
    state.f = state.f === "new" ? "" : "new";
    e.currentTarget.classList.toggle("on", state.f === "new");
    render();
  });
  const sortBtns = document.querySelectorAll("[data-sort]");
  sortBtns.forEach(b => b.addEventListener("click", () => {
    sortBtns.forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    state.s = b.dataset.sort;
    placeThumb();
    render();
  }));
  placeThumb();
  window.addEventListener("resize", placeThumb);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeThumb);
}
wire();
updateCountdowns();
setInterval(updateCountdowns, 1000);
init();


// ===== Dark / Light theme switcher =====
(() => {
  const switcher = document.getElementById("themeSwitcher");
  if (!switcher) return;

  const options = switcher.querySelectorAll(".theme-option");
  const storageKey = "fortniteShopTheme";

  function applyTheme(theme, save = true) {
    const selectedTheme = theme === "light" ? "light" : "dark";
    document.body.classList.toggle("light-mode", selectedTheme === "light");
    switcher.classList.toggle("light-selected", selectedTheme === "light");

    options.forEach((button) => {
      const active = button.dataset.theme === selectedTheme;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (save) {
      try { localStorage.setItem(storageKey, selectedTheme); } catch (_) {}
    }
  }

  options.forEach((button) => {
    button.addEventListener("click", () => applyTheme(button.dataset.theme));
  });

  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem(storageKey) || "dark"; } catch (_) {}
  applyTheme(savedTheme, false);
})();


// ===== Fracture.gg intro transition =====
(() => {
  const intro = document.getElementById("introScreen");
  if (!intro) return;

  // Let the logo breathe in for about two seconds, then burst into the shop.
  window.setTimeout(() => {
    intro.classList.add("intro-burst");
  }, 2200);

  intro.addEventListener("animationend", (event) => {
    if (event.target === intro && event.animationName === "fractureScreenBurst") {
      intro.remove();
    }
  });
})();
