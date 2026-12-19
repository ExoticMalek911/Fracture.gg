
const API = "https://fortnite-api.com/v2/shop";
const USE_MOCK = false;
const API_KEY = "";
const VBUCKS_ICON = "data:image/webp;base64,UklGRh4JAABXRUJQVlA4WAoAAAAQAAAAPwAAPwAAQUxQSB8DAAABoC3Jtmnban30sebWOvtc27bNR9u2bdu2bdu2bdu2Zx+9PSzNNeYPRMQEoI+ibWOMQZC5iDYietQYshHRwQJoTDbfuvufcOppp5563B7LTDcCIKpkIWFwAIML7PXQ1/+zyz/fvXjtyYEYMpDGEEY3eaQkyVS2NyfJn85dAlDpk4Qh1Y2fI2nJnV16skTadQsC2p8wiFnvIi2xSi+d/xzdhPYjNLDRj0yJlZfkqwtAq5OAI0ljP73krxtBq5IgZ9OcfTZyL2g1ojifJfufjAdBK1EcyZI5unFraAWKzWjM0+3/5aA9Bcz2p3smTPx2CpEeJMSnmJit8U5oD4pdaMzYuBm0qyCTfuMpp+SfjCfSjeJ4GrM2HgztQjDlr+55Jf9+Ekgnxe40Zm7cAdoJjTeZckv+akRHxVLJmb2nxaCdzmCZX8lTOgmeoeVnfFqkTcDUv9Hzc/46BUJLxHpMrGHiuogtDRzMsg4lD24XcVFdLoQCkIjbaHUw3g4BEOLQ80x1SHxS0BIm+YJejzcLCBB0qu/q8tFIi8Zpv6/Lh8Ntiqm/qMvrjZYwPMELTPV4TAAgjDTvqYfxZoQ2xVUs61DyHMQ2enxd9mkjQ7oFUx2cKyO0FEPz/ErPz/n9BJCW2BzvWab8jA9B2mgznkOrw+GIaA2DxTLm+fH/2RHaSGNkwtc95Wb+eBC00+G4J7NL3ACxHaQxOPN3nvJK/uGoSKfQ1GNoeRm3haKzFMPTfeopp8SXh4N0AR0Ju9Iy8tKXg6JbiWOaD9DyKXkOAroLg0Nz/cSUi/HN0SDdQbQZN0jmeST+ODcCepU4Ju5HyyL5P8tA0XsoRouTad4/4//rQlGlFs3iaHrqV8nfV0VEpSEUTd3tP5Z9Scb3F0FExSKNJpb9gG6VuZHXTY6I6oMOY7JzSC+9imTkxxsAij6KyGDE0nc7aWXyLtzNSH5+6ITQgD6LFsDSl/7AVk9mKTlby0d3GR+IyFEDMOWGp7/6p7F9+ueTq3ZZRAAVZBoUQJxqkeXW2WLzdVdfYfEZmgAkCjIWVXQfYkD2IkE1xqgagqCPAFZQOCDYBQAAMBkAnQEqQABAAD5tLJNGpCIhoS4STHCADYlsAJ0zEvvPyPmY21sYRSrcvop25nmA82D0eegB/Vf8B1qfoO+XN7F/7mftd7Mv/0zgD+O9ofeb5L/gEh0lXf5mAvfPOTS9TR/+55pPpf2Dv5R/busT+xXsRNWyyNHZHLbvIWibQCbzNADhp/eqakDJX9EnQh5pnWHasjd9xKqK5G7BPgrsIpaN5nr90hd1NeQaBJZU8goqscsgqHR/4d1yEksz4ZZWUfYmcXR+Kmfv4idCVShwYTAAAP7uba5yr8d8ziivX2G8XydzRnXcDoRlRlKnW6T5JqH8Gud1t2vRgNL22SI2S7xN2bj9ecpknXdztdARyX+9RY5R++pNHCekKkv4vtHzrmyMO5gkMBC1B3rcS0BUICxgsRNFDYbpGOLvdXf/+wWAmgn2O7Vy7XLYX1Ty3oDzX+0HMo9K6su24mx5O5fEBhKSHZBZRucb8XI+uJ+GhoyOnm1S2LtkmroQ+6vBu2/xD7T98bmTdzdT5ZTZgp/gCHn5I2q0TLk0Zz5l20kkGO574V9df8xB4hBGSJoDvNbzH0iKWWZVu/Oxag4OeYyHlO3ZxcMH58r0LPlmWSLYW0Ti/sPFN6QvYyK0+PUfVtC+WBEArdClopJVlb44x5m5Xxkr0K45alPuqH5XaXgRukEjiBJzYVSeowTY+lHLeM32lSc7+1yrXI/P8fIPkBMBYv9B8Y0bBw3BjlqzuFjekF7tkBykVcgwmYqQLeBcvrz1U0blbvTUX1fEAMCxpsTgBhm/6w8bV5ZQ3trJ9CZa58NqLsDN874fENWwL/JJkpBNF4GHdV2v/XP4G0ZnkNbsZTf1h4OqHyjnH+1PUDqE2/tVOike2SWfqlCHpx/faENjl2adzxTB8CbNk1PUAxEIl4cHQyuW68wpvrAgUDsAJ1HpPP6iNj+kvedFJuJC1zEG3UldyvMcZT4EWjpl6IvKYW/Im9xNEJEiXYNKV6OsWCbtv9ip/7RjwP+ZyCQ92J/kJn6P9dgBys/gE5+OIvrg/bGbOwXi9B8XE+VnVjQFsFhtrznT42sDbB/zrfA1XVMN0Win75EuFcCXiB/PFelBuwHIiQaoJBf/OR51GyGWoW1qEgWLD3xIP5qc1+unp+/7o1U0BvbA/4mIruft2dIAi1L3sJjiVwOW05T6wQK6vJa4dLfSq+BKsjUFBCJgREWDYS5/VTPojid9qIQ3hPLcnYhUM7s1xLbMjph4NPTbYNyWu0VP056AG904uA6U1od+6d02uxkUgffVT9eq99XlntKS0TZu7TkcoflReQVcsqqdfrcZV/IMBcZnALC1XERgVCGHyS4Dcy5p+oDWIqEK3/2OJkoGq4WkZ0FKG6/gHlSpje8uvsGYxeUX9avKt6pWP7a+fjOHBBBd8JcHGTp09xGi51SRwYAkxmEmxAAcp3Dg+4zyAdyP2mRT3qzw/obPxPLz7LIJyyzLreehKI8k68Y6QIG6XiLWpz8UIT7+qsyzIXythuz/YvxI7u0xuCNKf9VKFInZuEf1poYwU4bnvnKBJeSRuboiN1T6TBSWQmtE/86RxCgR82kkZmLQirW8KT4QdKE0Ng8Te3q0lUyougdruB111OjwrlQSDZSPmFozIubGcdgfLS3+gFRD+/MwwaHpZn/7KONQ1ll4TyOvqcqve5IVEtfpOxUfQlLMs3sw5oq93b/r7djgYQxwP5ed6a4pr4uQyTK3VMf7H1ITLknNEnVXuArWHjPEbsl+A0R6jNFSSJomWVFTDZKe4yro4s33ELu+YPOAoC8q6rjlXU+zEpUbJTk2X80Dq/Yi4sYA8EnUH1C5PhrmnWitUi77Hrx3X/hA1/kldmvDkCvNRyNKkbJ+YaIPMzGUght0MDhw7zUu33XXugdm+RXojb2L5ZC+JhSYk07WCUV7zcJKEfWmNxpCxBzG8bMagXqnvyOyhRSJaX3Invqgzfud6lhcLOQQxCV6AAA="
const CACHE_KEY = "shop_cache_v3";
const CACHE_HOURS = 3;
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
let activeCollectionUserId = "";

const COLLECTION_KEYS = {
  owned: "fracture_owned",
  favorite: "fracture_favorites",
  wishlist: "fracture_wishlist_v1"
};
function userCollectionKey(type, userId = activeCollectionUserId) {
  return `${COLLECTION_KEYS[type]}_user_${userId || "guest"}`;
}
function readLocalCollection(type, userId = activeCollectionUserId) {
  if (!userId || !COLLECTION_KEYS[type]) return [];
  try { return JSON.parse(localStorage.getItem(userCollectionKey(type, userId)) || "[]") || []; }
  catch (_) { return []; }
}
function writeLocalCollection(type, values, userId = activeCollectionUserId) {
  if (!userId || !COLLECTION_KEYS[type]) return;
  try { localStorage.setItem(userCollectionKey(type, userId), JSON.stringify([...new Set(values || [])])); } catch (_) {}
}
function clearLocalCollectionCache(userId) {
  if (!userId) return;
  for (const type of Object.keys(COLLECTION_KEYS)) {
    try { localStorage.removeItem(userCollectionKey(type, userId)); } catch (_) {}
  }
}
function readLegacyCollection(type) {
  try { return JSON.parse(localStorage.getItem(COLLECTION_KEYS[type]) || "[]") || []; }
  catch (_) { return []; }
}
function notifyCollectionsChanged() {
  window.dispatchEvent(new CustomEvent("fracture:collections-updated"));
}
async function getCollectionUser() {
  if (!supabaseClient) return null;
  const { data, error } = await supabaseClient.auth.getUser();
  if (error) throw error;
  return data.user || null;
}
const collectionSyncPromises = new Map();
function syncFractureCollections(user) {
  if (!supabaseClient || !user?.id) return Promise.resolve();
  if (collectionSyncPromises.has(user.id)) return collectionSyncPromises.get(user.id);
  const task = syncFractureCollectionsInternal(user).finally(() => collectionSyncPromises.delete(user.id));
  collectionSyncPromises.set(user.id, task);
  return task;
}
async function syncFractureCollectionsInternal(user) {
  // Never let a delayed request from a previous account overwrite the active account's cache.
  const { data: initialAuth, error: initialAuthError } = await supabaseClient.auth.getUser();
  if (initialAuthError) throw initialAuthError;
  if (initialAuth.user?.id !== user.id) return null;

  const { data: currentSettings, error: settingsReadError } = await supabaseClient
    .from("collection_settings").select("*").eq("user_id", user.id).maybeSingle();
  if (settingsReadError) throw settingsReadError;

  let settings = currentSettings;
  let isFirstSync = !settings;
  if (!settings) {
    const username = user.user_metadata?.fracture_username || null;
    const { data, error } = await supabaseClient.from("collection_settings")
      .insert({ user_id: user.id, username, is_public: false, show_owned: false, show_favorites: false, show_wishlist: false })
      .select().single();
    if (error) throw error;
    settings = data;
  } else {
    const username = user.user_metadata?.fracture_username || null;
    if (username && settings.username !== username) {
      const { error } = await supabaseClient.from("collection_settings")
        .update({ username, updated_at: new Date().toISOString() }).eq("user_id", user.id);
      if (error) console.warn("Could not update collection username:", error.message);
    }
  }

  const { data: remoteItems, error: itemsError } = await supabaseClient
    .from("collection_items").select("item_id,collection_type")
    .eq("user_id", user.id);
  if (itemsError) throw itemsError;

  if (!settings.collections_migrated) {
    // Import old device-wide data for only its original account.
    let legacyOwner = "";
    try { legacyOwner = localStorage.getItem("fracture_collection_owner_v1") || ""; } catch (_) {}
    const mayImportLegacy = !legacyOwner || legacyOwner === user.id;
    if (mayImportLegacy) {
      const migrationRows = [];
      for (const type of ["owned", "favorite", "wishlist"]) {
        for (const id of readLegacyCollection(type)) {
          const item = items.find(x => String(x.itemId || x.uid || x.name) === String(id) || String(x.legacyItemId || "") === String(id));
          migrationRows.push({ user_id:user.id, item_id:String(id), item_name:item?.name||String(id), item_image:item?.img||null, collection_type:type });
        }
      }
      if (migrationRows.length) {
        const { error } = await supabaseClient.from("collection_items").upsert(migrationRows, { onConflict: "user_id,item_id,collection_type" });
        if (error) throw error;
      }
      if (!legacyOwner) { try { localStorage.setItem("fracture_collection_owner_v1", user.id); } catch (_) {} }
    }
    const { error: migrationFlagError } = await supabaseClient.from("collection_settings")
      .update({ collections_migrated: true, updated_at: new Date().toISOString() }).eq("user_id", user.id);
    if (migrationFlagError) throw migrationFlagError;
  }

  // Re-check identity after network requests; a sign-out/account switch may have happened mid-sync.
  const { data: finalAuth, error: finalAuthError } = await supabaseClient.auth.getUser();
  if (finalAuthError) throw finalAuthError;
  if (finalAuth.user?.id !== user.id) return null;

  // The cloud is authoritative; every account gets its own local cache namespace.
  const { data: accountItems, error: accountItemsError } = await supabaseClient.from("collection_items")
    .select("item_id,collection_type").eq("user_id", user.id);
  if (accountItemsError) throw accountItemsError;
  const { data: verifiedAuth, error: verifiedAuthError } = await supabaseClient.auth.getUser();
  if (verifiedAuthError) throw verifiedAuthError;
  if (verifiedAuth.user?.id !== user.id) return null;
  for (const type of ["owned", "favorite", "wishlist"]) {
    writeLocalCollection(type, (accountItems || []).filter(row => row.collection_type === type).map(row => row.item_id), user.id);
  }
  notifyCollectionsChanged();
  return settings;
}
async function saveCollectionToCloud(type, values) {
  if (!supabaseClient) throw new Error("Supabase is not ready.");
  const user = await getCollectionUser();
  if (!user) throw new Error("Sign in with Google to sync your collection.");
  const ids = [...new Set((values || []).map(String))];
  const { data: existing, error: readError } = await supabaseClient.from("collection_items")
    .select("item_id").eq("user_id", user.id).eq("collection_type", type);
  if (readError) throw readError;

  const rows = ids.map(id => {
    const item = items.find(x => String(x.itemId || x.uid || x.name) === id || String(x.legacyItemId || "") === id);
    return {
      user_id: user.id,
      item_id: id,
      item_name: item?.name || id,
      item_image: item?.img || null,
      collection_type: type,
      updated_at: new Date().toISOString()
    };
  });
  if (rows.length) {
    const { error } = await supabaseClient.from("collection_items")
      .upsert(rows, { onConflict: "user_id,item_id,collection_type" });
    if (error) throw error;
  }
  const removed = (existing || []).map(row => row.item_id).filter(id => !ids.includes(id));
  if (removed.length) {
    const { error } = await supabaseClient.from("collection_items").delete()
      .eq("user_id", user.id).eq("collection_type", type).in("item_id", removed);
    if (error) throw error;
  }
  writeLocalCollection(type, ids, user.id);
  notifyCollectionsChanged();
}
async function saveCollectionSettings(values) {
  const user = await getCollectionUser();
  if (!user) throw new Error("Sign in with Google first.");
  const { error } = await supabaseClient.from("collection_settings").upsert({
    user_id: user.id,
    username: values.username || user.user_metadata?.fracture_username || null,
    is_public: !!values.is_public,
    show_owned: !!values.show_owned,
    show_favorites: !!values.show_favorites,
    show_wishlist: !!values.show_wishlist,
    updated_at: new Date().toISOString()
  }, { onConflict: "user_id" });
  if (error) throw error;
}

function mk(name, emoji, rarity, price, regular, isNew, id, type, ch, se) {
  const label = rarity[0].toUpperCase() + rarity.slice(1);
  return {
    finalPrice: price,
    regularPrice: regular || price,
    banner: isNew ? { value: "New", backendValue: "New" } : null,
    _emoji: emoji,
    brItems: [{
      name,
      type: { value: type },
      introduction: { chapter: String(ch), season: String(se) },
      rarity: { value: rarity, displayValue: label },
      images: id ? { icon: "https://fortnite-api.com/images/cosmetics/br/" + id + "/icon.png" } : {},
      shopHistory: isNew ? [] : ["x", "y"]
    }]
  };
}

const MOCK_DATA = {
  date: new Date().toISOString(),
  entries: [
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
  ]
};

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

async function loadShop() {
  if (USE_MOCK) return MOCK_DATA;

  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && cached.savedAt && Date.now() - cached.savedAt < CACHE_HOURS * 3600000) {
      return cached.data;
    }
  } catch (e) {}

  const headers = {};
  if (API_KEY) headers.Authorization = API_KEY;

  const response = await fetch(API, { headers });
  if (!response.ok) throw new Error("Shop API returned " + response.status);

  const json = await response.json();
  if (!json || !json.data || !Array.isArray(json.data.entries)) {
    throw new Error("Unexpected response from the Item Shop API");
  }

  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: json.data }));
  } catch (e) {}

  return json.data;
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function escapeHTML(value) {
  return safe(value);
}

/* Parse shop entries and preserve Fortnite's layout order. */
function parse(data) {
  const output = [];
  const entries = data.entries || [];

  entries.forEach((entry, index) => {
    const cosmetics = entry.brItems || entry.items || [];

    cosmetics.forEach((cosmetic, subIndex) => {
      const name = cosmetic.name || "Unknown Item";
      const type = String(cosmetic.type?.value || cosmetic.type?.displayValue || "other").toLowerCase();
      const rarity = String(cosmetic.rarity?.value || "common").toLowerCase();
      const rarityLabel = cosmetic.rarity?.displayValue || rarity;
      const intro = cosmetic.introduction || {};
      const chapter = String(intro.chapter || "");
      const season = String(intro.season || "");
      let seasonLabel = chapter && season ? `Chapter ${chapter} Season ${season}` : "";
      if (chapter === "7" && season === "5") seasonLabel = "Chapter 7 Season Treasure Hunters";
      if (chapter === "8" && season === "1") seasonLabel = "Infinite: Season 1";
      const image = cosmetic.images?.icon || cosmetic.images?.smallIcon || "";
      const price = Number(entry.finalPrice ?? entry.regularPrice ?? 0);
      const regular = Number(entry.regularPrice ?? price);
      const banner = entry.banner?.value || entry.banner?.backendValue || "";

      const layout = entry.layout || {};
      const section = layout.name || entry.section?.name || entry.section?.title || "Other";
      const rawOrder = layout.index ?? entry.section?.index;
      const sectionOrder = Number.isFinite(Number(rawOrder)) ? Number(rawOrder) : index;

      const offer = entry.offerId || cosmetic.id || `${index}-${subIndex}`;
      // A shop offer can contain several cosmetics. Use the cosmetic ID as
      // the per-item key so reactions, comments and collections don't collide.
      const itemId = cosmetic.id || `${offer}-${index}-${subIndex}`;
      const leaveAt = entry.outDate || entry.endDate || entry.offerEndDate || "";
      const description = cosmetic.description || cosmetic.shortDescription || "No description available.";
      const series = cosmetic.series?.value || cosmetic.series?.name || "";
      const setName = cosmetic.set?.value || cosmetic.set?.name || "";
      const releaseDate = cosmetic.releaseDate || cosmetic.added || "";
      const uid = `${offer}-${index}-${subIndex}`;

      output.push({
        uid,
        itemId,
        legacyItemId: offer,
        offerId: offer,
        name,
        type,
        rarity,
        rarityLabel,
        chapter,
        season,
        seasonLabel,
        img: image,
        price,
        regular,
        isNew: /new/i.test(banner),
        section,
        sectionOrder,
        leaveAt,
        description,
        series,
        setName,
        releaseDate,
        emoji: cosmetic._emoji || entry._emoji || "🎮"
      });
    });
  });

  return output;
}

function getReactionKey(item) {
  return String(item.itemId || item.uid || item.name);
}

function reactionButtonsHTML(item) {
  const key = getReactionKey(item);
  // Fall back to legacy offer-level records created before per-cosmetic IDs.
  const counts = reactionCounts[key] || (item.legacyItemId ? reactionCounts[item.legacyItemId] : {}) || {};
  const mine = myReactions[key] || (item.legacyItemId ? myReactions[item.legacyItemId] : "") || "";

  return `<div class="item-reactions" data-reaction-group="${escapeHTML(key)}" aria-label="Reactions">${REACTION_OPTIONS.map(emoji => {
    const count = counts[emoji] || 0;
    const selected = mine === emoji;
    return `<button class="reaction-btn${selected ? " selected" : ""}" type="button" data-reaction="${emoji}" data-reaction-key="${escapeHTML(key)}" aria-label="${REACTION_LABELS[emoji]}: ${count}" aria-pressed="${selected}" title="${REACTION_LABELS[emoji]}"><span class="reaction-emoji">${emoji}</span><span class="reaction-count">${count}</span></button>`;
  }).join("")}</div>`;
}

async function initReactions() {
  if (!window.supabase || !window.supabase.createClient) {
    console.warn("Supabase library not available.");
    return;
  }

  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  try {
    const { data: { session } } = await supabaseClient.auth.getSession();

    // Fracture uses Google OAuth accounts only; do not create anonymous guest users.
    visitorId = session?.user?.id || "";
    await refreshReactions();

    supabaseClient.channel("public:item_reactions")
      .on("postgres_changes", { event: "*", schema: "public", table: "item_reactions" }, refreshReactions)
      .subscribe();
  } catch (error) {
    console.error("Reaction setup failed:", error);
  }
}


let usernamePromptOpen=false;
let usernameModalMode="setup";
function showUsernameModal(current="",mode="setup"){
  const modal=document.getElementById("usernameModal"),input=document.getElementById("fractureUsername"),error=document.getElementById("usernameError");
  const title=document.getElementById("usernameTitle"),description=modal?.querySelector("p"),save=document.getElementById("saveUsername"),cancel=document.getElementById("cancelUsername");
  if(!modal||!input)return;
  usernameModalMode=mode;
  usernamePromptOpen=true;input.value=current||"";if(error)error.textContent="";
  if(title)title.textContent=mode==="change"?"Change your Fracture username":"Choose your Fracture username";
  if(description)description.textContent=mode==="change"?"Update the username other players see on Fracture.gg.":"This is how other players will see you on Fracture.gg.";
  if(save)save.textContent=mode==="change"?"Save changes":"Save username";
  if(cancel)cancel.hidden=mode!=="change";
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  setTimeout(()=>input.focus(),80);
}
function hideUsernameModal(){
  const modal=document.getElementById("usernameModal");if(!modal)return;
  modal.classList.remove("open");modal.setAttribute("aria-hidden","true");usernamePromptOpen=false;usernameModalMode="setup";
}
async function saveFractureUsername(event){
  event.preventDefault();
  const input=document.getElementById("fractureUsername"),error=document.getElementById("usernameError"),save=document.getElementById("saveUsername");
  const username=(input?.value||"").trim();
  if(!/^[A-Za-z0-9_]{3,20}$/.test(username)){if(error)error.textContent="Use 3–20 letters, numbers or underscores.";return;}
  if(!supabaseClient){if(error)error.textContent="Authentication is unavailable. Please reload and try again.";return;}
  save.disabled=true;save.textContent="Saving...";
  try{
    const {data,error:saveError}=await supabaseClient.auth.updateUser({data:{fracture_username:username}});
    if(saveError)throw saveError;
    hideUsernameModal();
    await updateAccountUI(data.user,false);
    await syncFractureCollections(data.user);
    showFractureAlert("Your Fracture username has been updated.","Username changed");
  }catch(saveError){
    console.error("Could not save Fracture username:",saveError);
    if(error)error.textContent=saveError.message||"Could not save username. Please try again.";
  }finally{
    save.disabled=false;save.textContent=usernameModalMode==="change"?"Save changes":"Save username";
  }
}
document.getElementById("usernameForm")?.addEventListener("submit",saveFractureUsername);
document.getElementById("cancelUsername")?.addEventListener("click",hideUsernameModal);
let accountUiGeneration = 0;
async function updateAccountUI(user,askForUsername=true) {
  const thisGeneration = ++accountUiGeneration;
  const button=document.getElementById("googleSignIn");
  const status=document.getElementById("accountStatus");
  const area=document.getElementById("accountArea");
  if(!button||!status||!area)return;
  const nextCollectionUserId = user?.id || "";
  if (activeCollectionUserId !== nextCollectionUserId) {
    activeCollectionUserId = nextCollectionUserId;
    // Never render an old device cache as the account's collection while cloud data is loading.
    clearLocalCollectionCache(nextCollectionUserId);
    notifyCollectionsChanged();
  }
  if(!user){window.__fractureGoogleConnected=false;window.__fractureUserAvatar="";visitorId="";const controls=area.querySelector(".account-controls");if(controls)controls.remove();const profile=area.querySelector(".google-profile");if(profile)profile.remove();const signOut=area.querySelector("#signOutButton");if(signOut)signOut.remove();const changeUsername=area.querySelector("#changeUsernameButton");if(changeUsername)changeUsername.remove();button.hidden=false;button.disabled=false;button.querySelector("span").textContent="Sign in with Google";status.hidden=false;status.textContent="Sign in to save your profile and interact";return;}
  let identities=[];
  try{const {data}=await supabaseClient.auth.getUserIdentities();identities=data?.identities||[];}catch(_){}
  if (thisGeneration !== accountUiGeneration) return;
  const { data: verifiedSession, error: verifiedSessionError } = await supabaseClient.auth.getUser();
  if (verifiedSessionError || verifiedSession.user?.id !== user.id || thisGeneration !== accountUiGeneration) return;
  const google=identities.find(identity=>identity.provider==="google");
  const hasGoogle=!!google;
  window.__fractureGoogleConnected=hasGoogle;
  let profile=area.querySelector(".google-profile");
  if(hasGoogle){
    const identityData=google.identity_data||{};
    const metadata=user.user_metadata||{};
    const avatar=identityData.avatar_url||identityData.picture||metadata.avatar_url||metadata.picture||"";
    window.__fractureUserAvatar=avatar;
    const displayName=metadata.fracture_username||identityData.name||identityData.full_name||user.email?.split("@")[0]||"Google user";
    button.hidden=true;
    let controls=area.querySelector(".account-controls");
    if(!controls){controls=document.createElement("div");controls.className="account-controls";area.appendChild(controls);}
    if(!profile){profile=document.createElement("div");profile.className="google-profile";profile.innerHTML='<img class="google-avatar" alt="Google profile photo"><div class="google-profile-copy"><strong class="google-username"></strong><span class="google-connected-label">Connected with Google</span></div>';controls.appendChild(profile);}
    else if(profile.parentElement!==controls)controls.appendChild(profile);
    const img=profile.querySelector(".google-avatar");
    if(avatar){img.src=avatar;img.hidden=false;}else{img.hidden=true;}
    profile.querySelector(".google-username").textContent=displayName;
    let changeUsername=area.querySelector("#changeUsernameButton");
    if(!changeUsername){
      changeUsername=document.createElement("button");
      changeUsername.id="changeUsernameButton";
      changeUsername.type="button";
      changeUsername.className="account-menu-item change-username-button";
      changeUsername.innerHTML='<span class="account-menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg></span><span>Change Username</span>';
      changeUsername.addEventListener("click",async()=>{
        closeAccountMenu();
        const {data,error}=await supabaseClient.auth.getUser();
        if(error){showFractureAlert("Could not load your account details. Please try again.");return;}
        showUsernameModal(data.user?.user_metadata?.fracture_username||"", "change");
      });
    }
    changeUsername.hidden=false;
    let signOut=area.querySelector("#signOutButton");
    if(!signOut){
      signOut=document.createElement("button");
      signOut.id="signOutButton";
      signOut.type="button";
      signOut.className="account-menu-item account-menu-signout";
      signOut.innerHTML='<span class="account-menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg></span><span>Sign out</span>';
      signOut.addEventListener("click",()=>{closeAccountMenu();signOutGoogleAccount();});
    }
    signOut.hidden=false;
    let menuButton=controls.querySelector("#accountMenuButton");
    let menu=controls.querySelector("#accountMenu");
    if(!menuButton){
      menuButton=document.createElement("button");
      menuButton.id="accountMenuButton";
      menuButton.type="button";
      menuButton.className="account-menu-trigger";
      menuButton.setAttribute("aria-label","Open account menu");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-controls","accountMenu");
      menuButton.innerHTML='<span></span><span></span><span></span>';
      menuButton.addEventListener("click",event=>{
        event.stopPropagation();
        const opening=!menu.classList.contains("open");
        menu.classList.toggle("open",opening);
        menuButton.setAttribute("aria-expanded",String(opening));
        menuButton.setAttribute("aria-label",opening?"Close account menu":"Open account menu");
      });
      controls.appendChild(menuButton);
      document.addEventListener("click",event=>{if(!controls.contains(event.target))closeAccountMenu();});
      document.addEventListener("keydown",event=>{if(event.key==="Escape")closeAccountMenu();});
    }
    if(!menu){
      menu=document.createElement("div");
      menu.id="accountMenu";
      menu.className="account-menu";
      menu.setAttribute("aria-label","Account menu");
      controls.appendChild(menu);
    }
    menu.append(changeUsername,signOut);
    status.hidden=true;
    syncFractureCollections(user).catch(error=>console.error("Collection sync failed:",error));
    if(!metadata.fracture_username&&askForUsername&&!usernamePromptOpen)showUsernameModal("");
  }else{
    window.__fractureUserAvatar="";
    if(profile)profile.remove();
    const signOut=area.querySelector("#signOutButton");if(signOut)signOut.remove();
    const changeUsername=area.querySelector("#changeUsernameButton");if(changeUsername)changeUsername.remove();
    button.hidden=false;button.disabled=false;
    button.querySelector("span").textContent="Sign in with Google";
    status.hidden=false;status.textContent=user.email||"Signed in";
  }
}
function closeAccountMenu(){
 const menu=document.getElementById("accountMenu"),trigger=document.getElementById("accountMenuButton");
 if(menu)menu.classList.remove("open");
 if(trigger){trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-label","Open account menu");}
}
function showFractureDialog({title="Fracture",message="",confirmLabel="OK",cancelLabel="",showCancel=false,inputValue=null,placeholder="",danger=false}={}){
  return new Promise(resolve=>{
    const overlay=document.createElement("div");
    overlay.className="modal-backdrop fracture-confirm-backdrop open";
    overlay.setAttribute("role","presentation");
    const modal=document.createElement("section");
    modal.className="item-modal fracture-confirm-modal";
    modal.setAttribute("role","dialog");
    modal.setAttribute("aria-modal","true");
    const heading=document.createElement("h2");
    heading.textContent=title;
    heading.id="fractureDialogTitle";
    modal.setAttribute("aria-labelledby",heading.id);
    const icon=document.createElement("div");
    icon.className="fracture-confirm-icon";
    icon.textContent=danger?"!":"✦";
    const copy=document.createElement("p");
    copy.textContent=message;
    modal.append(icon,heading,copy);
    let field=null;
    if(inputValue!==null){
      field=document.createElement("input");
      field.className="fracture-dialog-input";
      field.type="text";
      field.value=String(inputValue);
      field.placeholder=placeholder;
      field.maxLength=80;
      field.setAttribute("aria-label",placeholder||"Enter a value");
      modal.append(field);
    }
    const actions=document.createElement("div");
    actions.className="fracture-confirm-actions";
    if(showCancel){
      const cancel=document.createElement("button");
      cancel.type="button";
      cancel.className="fracture-confirm-cancel";
      cancel.textContent=cancelLabel||"Cancel";
      actions.append(cancel);
      cancel.addEventListener("click",()=>finish(false));
    }
    const accept=document.createElement("button");
    accept.type="button";
    accept.className="fracture-confirm-yes"+(danger?" fracture-confirm-danger":"");
    accept.textContent=confirmLabel;
    actions.append(accept);
    modal.append(actions);
    overlay.append(modal);
    let settled=false;
    const finish=value=>{
      if(settled)return;
      settled=true;
      document.removeEventListener("keydown",onKey);
      overlay.remove();
      resolve(value);
    };
    const onKey=event=>{
      if(event.key==="Escape"&&showCancel){event.preventDefault();finish(false);}
      if(event.key==="Enter"&&field){event.preventDefault();finish(field.value);}
    };
    accept.addEventListener("click",()=>finish(field?field.value:true));
    overlay.addEventListener("click",event=>{if(event.target===overlay&&showCancel)finish(false);});
    document.addEventListener("keydown",onKey);
    document.body.append(overlay);
    (field||accept).focus();
  });
}
function showFractureAlert(message,title="Fracture"){
  return showFractureDialog({title,message:String(message??""),confirmLabel:"OK"});
}
function showFractureConfirm(message,title="Please confirm",options={}){
  return showFractureDialog({title,message:String(message??""),confirmLabel:options.confirmLabel||"Yes",cancelLabel:options.cancelLabel||"Cancel",showCancel:true,danger:!!options.danger});
}
function showFracturePrompt(message,defaultValue="",title="Fracture"){
  return showFractureDialog({title,message:String(message??""),confirmLabel:"Save",cancelLabel:"Cancel",showCancel:true,inputValue:defaultValue,placeholder:"Enter a value"});
}
function showSignOutConfirmation(){
  return showFractureConfirm("Are you sure you want to sign out of your Fracture account?","Sign out?",{confirmLabel:"Yes"});
}
async function signOutGoogleAccount(){
  const button=document.getElementById("signOutButton");
  if(!supabaseClient||!button)return;
  const confirmed=await showSignOutConfirmation();
  if(!confirmed)return;
  button.disabled=true;
  button.textContent="Signing out...";
  try{
    const {error}=await supabaseClient.auth.signOut({scope:"local"});
    if(error)throw error;
    visitorId="";
    await updateAccountUI(null,false);
    await refreshReactions();
  }catch(error){
    console.error("Google sign-out failed:",error);
    button.disabled=false;
    button.textContent="Sign out";
    showFractureAlert("Could not sign out: "+(error.message||"Please try again."));
  }
}
async function connectGoogleAccount(){
  const button=document.getElementById("googleSignIn"),status=document.getElementById("accountStatus");
  if(!supabaseClient||!button)return;
  button.disabled=true;
  const label=button.querySelector("span");
  if(label)label.textContent="Redirecting to Google...";
  if(status)status.textContent="Opening secure Google sign-in";
  const redirectTo=window.location.origin+window.location.pathname;
  const {error}=await supabaseClient.auth.signInWithOAuth({
    provider:"google",
    options:{
      redirectTo,
      queryParams:{prompt:"select_account"}
    }
  });
  if(error){
    console.error("Google sign-in failed:",error);
    button.disabled=false;
    if(label)label.textContent="Continue with Google";
    if(status)status.textContent=error.message;
    showFractureAlert("Google sign-in could not start: "+error.message);
  }
}
async function refreshReactions() {
  if (!supabaseClient) return;

  const { data, error } = await supabaseClient
    .from("item_reactions")
    .select("item_id,emoji,user_id");

  if (error) {
    console.error("Could not load reactions:", error);
    return;
  }

  reactionCounts = {};
  myReactions = {};

  (data || []).forEach(row => {
    if (!reactionCounts[row.item_id]) reactionCounts[row.item_id] = {};
    reactionCounts[row.item_id][row.emoji] = (reactionCounts[row.item_id][row.emoji] || 0) + 1;
    if (row.user_id === visitorId) myReactions[row.item_id] = row.emoji;
  });

  reactionsReady = true;

  document.querySelectorAll(".item-reactions").forEach(group => {
    const key = group.dataset.reactionGroup;
    const item = items.find(i => getReactionKey(i) === key);
    if (item) group.outerHTML = reactionButtonsHTML(item);
  });
}


// Center-screen prompt for features that require a linked Google account.
function showGoogleConnectAlert() {
  const modal=document.getElementById("googleConnectAlert");
  if(!modal)return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
}
function closeGoogleConnectAlert() {
  const modal=document.getElementById("googleConnectAlert");
  if(!modal)return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
}
document.getElementById("googleAlertClose")?.addEventListener("click",closeGoogleConnectAlert);
document.getElementById("googleConnectAlert")?.addEventListener("click",event=>{
  if(event.target.id==="googleConnectAlert")closeGoogleConnectAlert();
});
document.getElementById("googleAlertConnect")?.addEventListener("click",()=>{
  closeGoogleConnectAlert();
  connectGoogleAccount();
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")closeGoogleConnectAlert();
});

async function toggleReaction(key, emoji) {
  if (!window.__fractureGoogleConnected) {
    showGoogleConnectAlert();
    return;
  }
  if (!supabaseClient || !reactionsReady || reactionBusy.has(key)) return;

  reactionBusy.add(key);

  try {
    const current = myReactions[key] || "";

    if (current === emoji) {
      const { error } = await supabaseClient.from("item_reactions")
        .delete().eq("item_id", key).eq("user_id", visitorId);
      if (error) throw error;
    } else {
      const { error } = await supabaseClient.from("item_reactions")
        .upsert({ item_id: key, user_id: visitorId, emoji }, { onConflict: "item_id,user_id" });
      if (error) throw error;
    }

    await refreshReactions();
  } catch (error) {
    console.error("Could not save reaction:", error);
  } finally {
    reactionBusy.delete(key);
  }
}

const TYPE_LABELS = {
  outfit: "Skin",
  pickaxe: "Pickaxe",
  emote: "Emote",
  glider: "Glider",
  backpack: "Back Bling",
  wrap: "Wrap",
  spray: "Spray",
  bundle: "Bundle",
  loadingscreen: "Loading Screen",
  music: "Music",
  contrail: "Contrail",
  toy: "Toy",
  emoji: "Emoji",
  pet: "Pet",
  instrument: "Instrument",
  car: "Car",
  track: "Jam Track",
  other: "Other"
};

const TYPE_ORDER = [
  "bundle", "outfit", "pickaxe", "emote", "glider", "backpack",
  "wrap", "spray", "music", "loadingscreen", "contrail",
  "instrument", "car", "track", "toy", "emoji", "pet"
];

const RARITIES = [
  ["legendary", "Legendary", "#f0a030"],
  ["epic", "Epic", "#b44cff"],
  ["rare", "Rare", "#2fa8ff"],
  ["uncommon", "Uncommon", "#5fd13a"],
  ["common", "Common", "#9aa3b2"]
];

const OPTS = {
  t: [],
  se: [],
  r: RARITIES.map(([v, l, c]) => ({ v, l, c }))
};

const DD_NAMES = { t: "Type", se: "Season", r: "Rarity" };
const state = { q: "", r: "", f: "", s: "default", t: "", se: "" };
const $ = id => document.getElementById(id);

function buildFilters() {
  const rank = t => TYPE_ORDER.indexOf(t) < 0 ? 99 : TYPE_ORDER.indexOf(t);
  const types = [...new Set(items.map(i => i.type))].sort((a, b) => rank(a) - rank(b));

  OPTS.t = types.map(t => ({ v: t, l: TYPE_LABELS[t] || t }));

  const seen = new Map();
  items.forEach(i => {
    if (i.seasonLabel) seen.set(i.seasonLabel, [Number(i.chapter), Number(i.season)]);
  });

  OPTS.se = [...seen.entries()]
    .sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1])
    .map(([value]) => ({ v: value, l: value }));
}

function ripple(el, e) {
  const rect = el.getBoundingClientRect();
  const diameter = Math.max(rect.width, rect.height);
  const span = document.createElement("span");
  span.className = "rip";
  span.style.cssText = `width:${diameter}px;height:${diameter}px;left:${e.clientX - rect.left - diameter / 2}px;top:${e.clientY - rect.top - diameter / 2}px`;

  el.appendChild(span);
  setTimeout(() => span.remove(), 600);
}

function placeThumb() {
  const button = document.querySelector(".seg button.on");
  const thumb = $("thumb");

  if (!button || !thumb) return;
  thumb.style.width = button.offsetWidth + "px";
  thumb.style.transform = `translateX(${button.offsetLeft}px)`;
}

let openKey = null;

function closeMenu() {
  $("menu").classList.remove("open");
  document.querySelectorAll(".ddbtn").forEach(button => button.classList.remove("open"));
  openKey = null;
}

function openMenu(key, button) {
  if (openKey === key) return closeMenu();

  closeMenu();
  const menu = $("menu");
  const options = [{ v: "", l: "All " + DD_NAMES[key], all: true }].concat(OPTS[key]);

  menu.className = "menu" + (key === "se" ? " grid2" : "");
  menu.innerHTML = options.map((option, index) =>
    `<button class="opt${option.all ? " all" : ""}${state[key] === option.v ? " sel" : ""}" data-v="${safe(option.v)}" style="--d:${index * 28}ms">` +
    (option.c ? `<span class="dot" style="--dc:${option.c}"></span>` : "") +
    `${safe(option.l)}<span class="chk">✓</span></button>`
  ).join("");

  menu.style.width = "100%";
  menu.style.left = "";
  menu.style.top = "";

  void menu.offsetWidth;
  menu.classList.add("open");
  button.classList.add("open");
  openKey = key;
}

function getVisibleItems() {
  let result = [...items];

  if (state.q) result = result.filter(item => [item.name,item.setName,item.series,item.type,item.rarityLabel,item.seasonLabel].filter(Boolean).join(" ").toLowerCase().includes(state.q));
  if (state.r) result = result.filter(item => item.rarity === state.r);
  if (state.t) result = result.filter(item => item.type === state.t);
  if (state.se) result = result.filter(item => item.seasonLabel === state.se);
  if (state.f === "new") result = result.filter(item => item.isNew);
  if (state.s === "low") result.sort((a, b) => a.price - b.price);
  if (state.s === "high") result.sort((a, b) => b.price - a.price);

  return result;
}

/* Render sections in Fortnite's layout.index order. */
function render() {
  const grid = $("grid");
  const visible = getVisibleItems();

  $("count").textContent = `${visible.length} items`;

  const groups = new Map();

  visible.forEach(item => {
    const section = item.section || "Other";

    if (!groups.has(section)) {
      groups.set(section, {
        order: item.sectionOrder ?? 9999,
        items: []
      });
    }

    groups.get(section).items.push(item);
  });

  if (!visible.length) {
    grid.innerHTML = "";
    $("msg").textContent = "No items found. Try changing your filters.";
    return;
  }

  $("msg").textContent = "";

  const sortedGroups = [...groups.entries()].sort((a, b) => a[1].order - b[1].order);

  grid.innerHTML = sortedGroups.map(([title, group]) => {
    const sectionItems = group.items;

    const cards = sectionItems.map((item, index) => {
      const color = ({
        legendary: "#f0a030",
        epic: "#b44cff",
        rare: "#2fa8ff",
        uncommon: "#5fd13a",
        common: "#9aa3b2"
      })[item.rarity] || "#e84a8a";

      const selectedClass = item.isNew ? "new-item" : "";

      return `<article class="item ${selectedClass}" style="--c:${color};--d:${Math.min(index, 24) * 40}ms">
        ${item.isNew ? '<span class="badge">NEW</span>' : ""}
        ${item.img ? `<img src="${safe(item.img)}" alt="${safe(item.name)}" loading="lazy" data-e="${safe(item.emoji)}" onerror="this.outerHTML='<div class=ph>'+this.dataset.e+'</div>'">` : `<div class="ph">${safe(item.emoji)}</div>`}
        <div class="info">
          <div class="name" title="${safe(item.name)}">${safe(item.name)}</div>
          <div class="rar">${safe(item.rarityLabel)}</div>
          <div class="leaves-countdown"><b>Leaves in</b><span class="timer" data-countdown="${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? new Date(item.leaveAt).getTime() : ""}">${item.leaveAt ? "Calculating…" : "End time unavailable"}</span><span class="end-date">${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? "Ends: " + safe(new Date(item.leaveAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })) : ""}</span></div>
          <div class="price">${item.regular > item.price ? `<s>${item.regular.toLocaleString("en-US")}</s>` : ""}${item.price.toLocaleString("en-US")} <img class="vb" src="${VBUCKS_ICON}" alt="V-Bucks" onerror="this.outerHTML='<span class=vbf>V</span>'"></div>
          ${reactionButtonsHTML(item)}
          ${window.__fractureFeatureControls ? window.__fractureFeatureControls(item) : ""}
          <button class="view-btn" type="button" data-view-item="${safe(item.uid)}">VIEW ITEM</button>
        </div>
      </article>`;
    }).join("");

    return `<section class="shop-section"><h2 class="section-title">${safe(title)}<span class="section-count">${sectionItems.length}</span></h2><div class="grid">${cards}</div></section>`;
  }).join("");

  updateCountdowns();
}


let commentsBusy=false;
let commentActionBusy=new Set();
function commentAvatarHTML(comment){
 const avatar=(comment.user_id&&comment.user_id===visitorId&&window.__fractureUserAvatar)||comment.avatar_url||"";
 const initial=(comment.username||"U").trim().charAt(0).toUpperCase()||"U";
 return avatar?`<img class="comment-avatar" src="${safe(avatar)}" alt="" loading="lazy" onerror="this.outerHTML='<span class=comment-avatar-fallback>${safe(initial)}</span>'">`:`<span class="comment-avatar-fallback">${safe(initial)}</span>`;
}
function commentsSectionHTML(item){
 const canComment=!!window.__fractureGoogleConnected;
 return `<section class="item-comments epic-chat" id="itemComments" data-item-id="${safe(item.itemId||item.uid)}">
 <div class="comments-heading"><div><span class="chat-eyebrow">COMMUNITY COMMENTS</span><h3>Comments</h3><p>Share your thoughts on this item.</p></div><span class="comments-count" id="commentsCount">…</span></div>
 <div class="comments-compose" id="commentsCompose">${canComment?`<form id="commentForm" class="chat-compose-form"><div class="compose-avatar">${commentAvatarHTML({username:"You",avatar_url:window.__fractureUserAvatar||""})}</div><div class="compose-main"><textarea id="commentInput" maxlength="500" rows="2" placeholder="Write a comment…" required></textarea><div class="comment-compose-footer"><span>Keep it friendly · 500 characters max</span><button type="submit" id="postComment"><span>Post comment</span><b>➤</b></button></div></div></form>`:`<div class="chat-signin"><div class="chat-lock">✦</div><div><strong>Join the discussion</strong><p>Connect your Google account to post comments and vote.</p></div><button type="button" class="comments-connect" id="commentsConnect">Connect</button></div>`}</div>
 <div class="comments-list" id="commentsList"></div></section>`;
}
function renderCommentMessage(comment,reactions,children){
 const own=comment.user_id===visitorId,mine=reactions.mine[comment.id]||0;
 const likes=reactions.counts[comment.id]?.likes||0,dislikes=reactions.counts[comment.id]?.dislikes||0;
 const date=comment.created_at?new Date(comment.created_at).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"}):"";
 const replyHTML=(children||[]).map(child=>renderCommentMessage(child,reactions,[])).join("");
 return `<article class="comment-card chat-message${own?" own-message":""}" data-comment-id="${safe(comment.id)}">${commentAvatarHTML(comment)}<div class="comment-body">
 <div class="comment-meta"><strong>${safe(comment.username||"Player")}</strong>${own?'<span class="chat-you-tag">YOU</span>':""}<time>${safe(date)}</time></div><p>${safe(comment.content)}</p>
 <div class="comment-actions"><button type="button" class="comment-vote${mine===1?" active-like":""}" data-comment-vote="1" data-comment-id="${safe(comment.id)}" aria-pressed="${mine===1}" title="Like"><span>▲</span><b>${likes}</b></button><button type="button" class="comment-vote dislike${mine===-1?" active-dislike":""}" data-comment-vote="-1" data-comment-id="${safe(comment.id)}" aria-pressed="${mine===-1}" title="Dislike"><span>▼</span><b>${dislikes}</b></button><button type="button" class="comment-reply" data-reply="${safe(comment.id)}">↩ Reply</button>${own?'<button type="button" class="comment-delete" data-delete-comment>Delete</button>':""}</div>
 <form class="inline-reply-form" data-reply-form="${safe(comment.id)}" hidden><textarea maxlength="500" rows="2" placeholder="Write a reply…" required></textarea><div><button type="button" data-cancel-reply>Cancel</button><button type="submit">Reply</button></div></form>
 ${replyHTML?`<div class="comment-replies"><div class="replies-label">REPLIES</div>${replyHTML}</div>`:""}</div></article>`;
}
async function loadItemComments(item){
 const list=document.getElementById("commentsList"),count=document.getElementById("commentsCount");if(!list)return;
 if(!supabaseClient){list.innerHTML='<div class="comments-empty">Comments are unavailable right now. Please reload the page.</div>';if(count)count.textContent="—";return;}
 const itemId=String(item.itemId||item.uid);
 let {data,error}=await supabaseClient.from("item_comments").select("id,user_id,username,avatar_url,content,created_at,parent_comment_id").eq("item_id",itemId).order("created_at",{ascending:false}).limit(150);
 if(error){console.error("Could not load comments:",error);list.innerHTML='<div class="comments-empty">The conversation could not be loaded.</div>';if(count)count.textContent="—";return;}
 if(!data.length&&item.legacyItemId&&item.legacyItemId!==itemId){const legacy=await supabaseClient.from("item_comments").select("id,user_id,username,avatar_url,content,created_at,parent_comment_id").eq("item_id",String(item.legacyItemId)).order("created_at",{ascending:false}).limit(150);if(!legacy.error&&legacy.data?.length)data=legacy.data;}
 if(count)count.textContent=String(data.length);
 if(!data.length){list.innerHTML='<div class="comments-empty"><span>✦</span><strong>It’s quiet in here.</strong><p>Be the first to start this discussion.</p></div>';return;}
 const ids=data.map(row=>row.id);
 const rr=ids.length?await supabaseClient.from("item_comment_reactions").select("comment_id,user_id,reaction").in("comment_id",ids):{data:[],error:null};
 if(rr.error)console.warn("Could not load comment reactions:",rr.error);
 const reactions={counts:{},mine:{}};
 (rr.data||[]).forEach(row=>{const b=reactions.counts[row.comment_id]||(reactions.counts[row.comment_id]={likes:0,dislikes:0});if(row.reaction===1)b.likes++;else if(row.reaction===-1)b.dislikes++;if(row.user_id===visitorId)reactions.mine[row.comment_id]=row.reaction;});
 const roots=data.filter(row=>!row.parent_comment_id),children={};
 data.filter(row=>row.parent_comment_id).forEach(row=>(children[row.parent_comment_id]||(children[row.parent_comment_id]=[])).push(row));
 list.innerHTML=roots.length?roots.map(row=>renderCommentMessage(row,reactions,children[row.id]||[])).join(""):'<div class="comments-empty">No top-level messages yet.</div>';
}
async function submitItemComment(event){
 event.preventDefault();if(!window.__fractureGoogleConnected){showGoogleConnectAlert();return;}if(!supabaseClient||commentsBusy)return;
 const section=document.getElementById("itemComments"),input=document.getElementById("commentInput"),button=document.getElementById("postComment"),itemId=section?.dataset.itemId,content=(input?.value||"").trim();
 if(!itemId||!content||content.length>500)return;commentsBusy=true;if(button){button.disabled=true;button.textContent="Sending…";}
 try{const {error}=await supabaseClient.from("item_comments").insert({item_id:itemId,content});if(error)throw error;input.value="";const item=items.find(x=>String(x.itemId||x.uid)===itemId);if(item)await loadItemComments(item);}
 catch(error){console.error("Could not post comment:",error);showFractureAlert("Couldn't post your comment. Please try again.");}
 finally{commentsBusy=false;if(button){button.disabled=false;button.innerHTML='<span>Post comment</span><b>➤</b>';}}
}
async function submitCommentReply(form){
 if(!window.__fractureGoogleConnected||!supabaseClient)return;const parentId=form.dataset.replyForm,section=document.getElementById("itemComments"),content=(form.querySelector("textarea")?.value||"").trim();
 if(!parentId||!content||content.length>500||commentActionBusy.has(parentId))return;commentActionBusy.add(parentId);
 const submit=form.querySelector('button[type="submit"]');if(submit){submit.disabled=true;submit.textContent="Sending…";}
 try{const {error}=await supabaseClient.from("item_comments").insert({item_id:section.dataset.itemId,parent_comment_id:parentId,content});if(error)throw error;const item=items.find(x=>String(x.itemId||x.uid)===section.dataset.itemId);if(item)await loadItemComments(item);}
 catch(error){console.error("Could not post reply:",error);showFractureAlert("Couldn't send your reply. Please try again.");if(submit){submit.disabled=false;submit.textContent="Reply";}}
 finally{commentActionBusy.delete(parentId);}
}
async function toggleCommentVote(button){
 if(!window.__fractureGoogleConnected){showGoogleConnectAlert();return;}if(!supabaseClient)return;
 const id=button.dataset.commentId,vote=Number(button.dataset.commentVote);if(!id||![-1,1].includes(vote)||commentActionBusy.has("vote:"+id))return;
 commentActionBusy.add("vote:"+id);button.disabled=true;
 try{const {data:existing,error:readError}=await supabaseClient.from("item_comment_reactions").select("reaction").eq("comment_id",id).eq("user_id",visitorId).maybeSingle();if(readError)throw readError;
 if(existing?.reaction===vote){const {error}=await supabaseClient.from("item_comment_reactions").delete().eq("comment_id",id).eq("user_id",visitorId);if(error)throw error;}
 else{const {error}=await supabaseClient.from("item_comment_reactions").upsert({comment_id:id,user_id:visitorId,reaction:vote},{onConflict:"comment_id,user_id"});if(error)throw error;}
 const section=document.getElementById("itemComments"),item=items.find(x=>String(x.itemId||x.uid)===section?.dataset.itemId);if(item)await loadItemComments(item);}
 catch(error){console.error("Could not react to comment:",error);showFractureAlert("Couldn't update your reaction. Please try again.");}
 finally{commentActionBusy.delete("vote:"+id);button.disabled=false;}
}
async function deleteItemComment(button){
 if(!window.__fractureGoogleConnected||!supabaseClient)return;const card=button.closest("[data-comment-id]"),id=card?.dataset.commentId;if(!id||!(await showFractureConfirm("Delete your message?","Delete comment?",{confirmLabel:"Delete",danger:true})))return;button.disabled=true;
 try{const {error}=await supabaseClient.from("item_comments").delete().eq("id",id);if(error)throw error;const section=document.getElementById("itemComments"),item=items.find(x=>String(x.itemId||x.uid)===section?.dataset.itemId);if(item)await loadItemComments(item);}
 catch(error){console.error("Could not delete comment:",error);showFractureAlert("Couldn't delete your message. Please try again.");button.disabled=false;}
}
function openItemModal(uid) {
  const item = items.find(candidate => candidate.uid === uid);
  if (!item) return;

  const modal = $("itemModal");
  const content = $("modalContent");
  const season = item.seasonLabel || "Not available";
  const description = item.description || "No description available.";

  const color = ({
    legendary: "#f0a030",
    epic: "#b44cff",
    rare: "#2fa8ff",
    uncommon: "#5fd13a",
    common: "#9aa3b2"
  })[item.rarity] || "#e84a8a";

  const art = item.img
    ? `<img class="modal-art" src="${safe(item.img)}" alt="${safe(item.name)}">`
    : `<div class="modal-art ph">${safe(item.emoji || "🎮")}</div>`;

  content.innerHTML = `${art}<h2 class="modal-name" id="modalName">${safe(item.name)}</h2><div class="modal-rarity" style="color:${color}">${safe(item.rarityLabel || "Item")}</div><div class="modal-details"><div class="modal-detail"><small>Type</small><strong>${safe(TYPE_LABELS[item.type] || item.type || "Other")}</strong></div><div class="modal-detail"><small>Introduced in</small><strong>${safe(season)}</strong></div><div class="modal-detail"><small>Shop section</small><strong>${safe(item.section || "Other")}</strong></div><div class="modal-detail"><small>Offer ID</small><strong>${safe(item.itemId || "Not available")}</strong></div></div><div class="modal-description"><small>Description</small><p>${safe(description)}</p></div><div class="modal-leaves"><small>Leaves in</small><strong data-countdown="${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? new Date(item.leaveAt).getTime() : ""}">${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? "Calculating…" : "End time unavailable"}</strong><span>${item.leaveAt && Number.isFinite(new Date(item.leaveAt).getTime()) ? "Ends: " + safe(new Date(item.leaveAt).toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" })) : "The API did not provide an end time for this offer."}</span></div><div class="modal-price">${safe(Number(item.price || 0).toLocaleString("en-US"))} V-Bucks</div>${commentsSectionHTML(item)}`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  updateCountdowns();
  document.body.style.overflow = "hidden";
  $("modalClose").focus();
  loadItemComments(item);
}

function updateCountdowns() {
  const now = Date.now();

  document.querySelectorAll("[data-countdown]").forEach(element => {
    const end = Number(element.dataset.countdown);
    if (!Number.isFinite(end) || end <= 0) return;

    let remaining = Math.max(0, Math.floor((end - now) / 1000));
    const days = Math.floor(remaining / 86400);
    remaining %= 86400;

    const hours = Math.floor(remaining / 3600);
    remaining %= 3600;

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    element.textContent = end <= now
      ? "Offer ended"
      : `${days}d ${String(hours).padStart(2,"0")}h ${String(minutes).padStart(2,"0")}m ${String(seconds).padStart(2,"0")}s`;
  });
}

function closeItemModal() {
  const modal = $("itemModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function wire() {
  const search = $("search");
  const clear = $("clear");

  $("grid").addEventListener("click", event => {
    const reactionButton = event.target.closest("[data-reaction]");

    if (reactionButton) {
      event.preventDefault();
      event.stopPropagation();
      toggleReaction(reactionButton.dataset.reactionKey, reactionButton.dataset.reaction);
      return;
    }

    const button = event.target.closest("[data-view-item]");
    if (button) openItemModal(button.dataset.viewItem);
  });

  $("modalClose").addEventListener("click", closeItemModal);
  $("modalContent").addEventListener("submit",event=>{
    if(event.target.id==="commentForm")submitItemComment(event);
  });
  $("modalContent").addEventListener("submit",event=>{const reply=event.target.closest("[data-reply-form]");if(reply){event.preventDefault();submitCommentReply(reply);}});
  $("modalContent").addEventListener("click",event=>{
    const connect=event.target.closest("#commentsConnect");if(connect){connectGoogleAccount();return;}
    const del=event.target.closest("[data-delete-comment]");if(del){deleteItemComment(del);return;}
    const vote=event.target.closest("[data-comment-vote]");if(vote){toggleCommentVote(vote);return;}
    const reply=event.target.closest("[data-reply]");if(reply){if(!window.__fractureGoogleConnected){showGoogleConnectAlert();return;}const form=$("modalContent").querySelector('[data-reply-form="'+reply.dataset.reply+'"]');if(form){form.hidden=!form.hidden;if(!form.hidden)form.querySelector("textarea")?.focus();}return;}
    const cancel=event.target.closest("[data-cancel-reply]");if(cancel){const form=cancel.closest("[data-reply-form]");if(form)form.hidden=true;}
  });

  $("itemModal").addEventListener("click", event => {
    if (event.target === $("itemModal")) closeItemModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && $("itemModal").classList.contains("open")) closeItemModal();
  });

  search.addEventListener("input", () => {
    state.q = search.value.trim().toLowerCase();
    clear.classList.toggle("show", !!search.value);
    render();
  });

  clear.addEventListener("click", () => {
    search.value = "";
    state.q = "";
    clear.classList.remove("show");
    search.focus();
    render();
  });

  document.querySelectorAll(".ddbtn").forEach(button =>
    button.addEventListener("click", event => {
      event.stopPropagation();
      openMenu(button.dataset.dd, button);
    })
  );

  $("menu").addEventListener("click", event => {
    const option = event.target.closest(".opt");
    if (!option) return;

    const key = openKey;
    state[key] = option.dataset.v;

    document.querySelector('.ddbtn[data-dd="' + key + '"]')
      .classList.toggle("active", state[key] !== "");

    closeMenu();
    render();
  });

  document.addEventListener("click", event => {
    if (openKey && !event.target.closest("#filters")) closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  $("newChip").addEventListener("click", event => {
    ripple(event.currentTarget, event);
    state.f = state.f === "new" ? "" : "new";
    event.currentTarget.classList.toggle("on", state.f === "new");
    render();
  });

  const sortButtons = document.querySelectorAll("[data-sort]");

  sortButtons.forEach(button => button.addEventListener("click", () => {
    sortButtons.forEach(other => other.classList.remove("on"));
    button.classList.add("on");
    state.s = button.dataset.sort;
    placeThumb();
    render();
  }));

  placeThumb();
  window.addEventListener("resize", placeThumb);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(placeThumb);
  }
}

async function init() {
  try {
    const data = await loadShop();

    items = parse(data);
    buildFilters();

    const date = data.date ? new Date(data.date) : new Date();

    $("updated").textContent =
      "Last updated: " + date.toLocaleDateString("en-US") +
      " • " + items.length + " items • " +
      items.filter(item => item.isNew).length + " new";

    render();
  } catch (error) {
    $("updated").textContent = "";

    try {
      localStorage.removeItem(CACHE_KEY);
    } catch (e) {}

    $("msg").innerHTML =
      "Failed to load the shop.<br><small>" +
      String(error.message || error).replace(/</g, "&lt;") +
      "</small><br><br><button onclick=\"location.reload()\" style=\"padding:8px 16px;border-radius:8px;border:0;background:#7c5cff;color:#fff;font-size:1rem\">Retry</button>";

    console.error(error);
  }
}

startShopCountdown();
wire();
updateCountdowns();
setInterval(updateCountdowns, 1000);
initReactions().then(async()=>{
  // Keep the shop usable even if the Supabase CDN/client fails to initialize.
  if(!supabaseClient){
    await updateAccountUI(null);
    const button=document.getElementById("googleSignIn"),status=document.getElementById("accountStatus");
    if(button)button.disabled=true;
    if(status)status.textContent="Account services unavailable. Please reload.";
    return;
  }
  try{
    const {data:{session}}=await supabaseClient.auth.getSession();
    await updateAccountUI(session?.user||null);
    supabaseClient.auth.onAuthStateChange((_event,session)=>{
      visitorId=session?.user?.id||"";
      updateAccountUI(session?.user||null);
      refreshReactions();
    });
  }catch(error){
    console.error("Supabase account initialization failed:",error);
    await updateAccountUI(null);
  }
});
document.getElementById("googleSignIn")?.addEventListener("click",connectGoogleAccount);
// Shop initialization starts after free feature setup.

(() => {
  const switcher = document.getElementById("themeSwitcher");
  if (!switcher) return;

  const options = switcher.querySelectorAll(".theme-option");
  const storageKey = "fortniteShopTheme";

  function applyTheme(theme, save = true) {
    const selectedTheme = theme === "light" ? "light" : "dark";

    document.body.classList.toggle("light-mode", selectedTheme === "light");
    switcher.classList.toggle("light-selected", selectedTheme === "light");

    options.forEach(button => {
      const active = button.dataset.theme === selectedTheme;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (save) {
      try {
        localStorage.setItem(storageKey, selectedTheme);
      } catch (_) {}
    }
  }

  options.forEach(button =>
    button.addEventListener("click", () => applyTheme(button.dataset.theme))
  );

  let savedTheme = "dark";

  try {
    savedTheme = localStorage.getItem(storageKey) || "dark";
  } catch (_) {}

  applyTheme(savedTheme, false);
})();

(() => {
  const root = document.documentElement;
  const intro = document.getElementById("introScreen");
  const switcher = document.getElementById("themeSwitcher");
  const account = document.getElementById("accountArea");

  // A single viewport-fixed layer owns both controls; the controls themselves are positioned inside it.
  let viewportLayer = document.getElementById("viewportControls");
  if (!viewportLayer) {
    viewportLayer = document.createElement("div");
    viewportLayer.id = "viewportControls";
    root.appendChild(viewportLayer);
  }
  if (switcher && switcher.parentElement !== viewportLayer) viewportLayer.appendChild(switcher);
  if (account && account.parentElement !== viewportLayer) viewportLayer.appendChild(account);

  if (!intro) {
    root.classList.remove("intro-active");
    return;
  }

  root.classList.add("intro-active");
  window.setTimeout(() => intro.classList.add("intro-burst"), 2200);

  intro.addEventListener("animationend", event => {
    if (event.target === intro && event.animationName === "fractureScreenBurst") {
      intro.remove();
      root.classList.remove("intro-active");
    }
  });
})();


/* Free Fracture.gg tools */
(() => {
  const K = { recent:"fracture_recent", seen:"fracture_seen", alerts:"fracture_alerts" };
  const read = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch(e) { return d; } };
  const save = (k,v) => { try { localStorage.setItem(k,JSON.stringify(v)); } catch(e) {} };
  let fav=readLocalCollection("favorite"), owned=readLocalCollection("owned"), recent=read(K.recent,[]), seen=read(K.seen,{}), favOnly=false, ownedOnly=false, list=false;
  const key = x => String(x.itemId || x.uid || x.name);
  const has = (arr,x) => arr.includes(key(x)) || (!!x.legacyItemId && arr.includes(String(x.legacyItemId)));
  const panel = html => { let p=$("featurePanel"); if(!p)return; p.innerHTML=html; p.hidden=false; p.scrollIntoView({behavior:"smooth",block:"nearest"}); };
  function toolbar() {
    if($("featureToolbar"))return;
    let el=document.createElement("section"); el.id="featureToolbar"; el.className="feature-toolbar";
    el.innerHTML='<div class="feature-heading"><span>YOUR SHOP TOOLS</span><small>Free features</small></div><div class="feature-actions"><button data-tool="fav">♡ Favorites <b id="favCount">0</b></button><button data-tool="owned">✓ Owned <b id="ownedCount">0</b></button><button data-tool="random">🎲 Random item</button><button data-tool="summary">☰ Shop summary</button><button data-tool="stats">▥ Rarity stats</button><button data-tool="calc">＋ Value calculator</button><button data-tool="recent">◷ Recently viewed</button><button data-tool="view">▦ Grid / list</button><button data-tool="alerts">♢ Shop alerts</button></div><div class="advanced-filters"><label>Series <select id="seriesFilter"><option value="">All series</option></select></label><label>Set <select id="setFilter"><option value="">All sets</option></select></label><label>Release date <select id="releaseFilter"><option value="">Any release date</option><option value="yes">Has release date</option><option value="no">No release date data</option></select></label></div><div id="featurePanel" class="feature-panel" hidden></div>';
    $("grid").before(el);
    let top=document.createElement("button");top.id="backToTop";top.type="button";top.textContent="↑";top.title="Back to top";top.setAttribute("aria-label","Back to top");document.body.appendChild(top);top.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));window.addEventListener("scroll",()=>top.classList.toggle("visible",window.scrollY>500),{passive:true});
    el.addEventListener("click",action);
    ["seriesFilter","setFilter","releaseFilter"].forEach(id=>$(id).addEventListener("change",render));
  }
  function counts(){ if($("favCount"))$("favCount").textContent=fav.length; if($("ownedCount"))$("ownedCount").textContent=owned.length; document.querySelectorAll("#grid .grid").forEach(g=>g.classList.toggle("list-view",list)); }
  function controls(x){return '<div class="item-feature-buttons"><button data-fav="'+safe(x.uid)+'" title="Favorite">'+(has(fav,x)?"♥":"♡")+'</button><button data-owned="'+safe(x.uid)+'">'+(has(owned,x)?"✓ Owned":"+ Owned")+'</button><button data-copy="'+safe(x.uid)+'">Copy</button></div>';}
  window.__fractureFeatureControls = controls;
  function action(e){
    let b=e.target.closest("[data-tool]"); if(!b)return;
    let a=b.dataset.tool;
    if(a==="fav"){favOnly=!favOnly;ownedOnly=false;render();return;}
    if(a==="owned"){ownedOnly=!ownedOnly;favOnly=false;render();return;}
    if(a==="view"){list=!list;counts();return;}
    if(a==="random"){let a=getVisibleItems();if(a.length)openItemModal(a[Math.floor(Math.random()*a.length)].uid);return;}
    if(a==="summary"){let sum=items.reduce((n,x)=>n+x.price,0),fresh=items.filter(x=>x.isNew).length;panel('<h3>Today’s shop summary</h3><div class="feature-metrics"><div><b>'+items.length+'</b><span>Items</span></div><div><b>'+fresh+'</b><span>New items</span></div><div><b>'+sum.toLocaleString()+'</b><span>Total V-Bucks</span></div></div>');return;}
    if(a==="stats"){let c={};items.forEach(x=>c[x.rarityLabel]=(c[x.rarityLabel]||0)+1);panel('<h3>Rarity statistics</h3>'+Object.keys(c).sort((x,y)=>c[y]-c[x]).map(x=>'<div class="stat-line"><span>'+safe(x)+'</span><b>'+c[x]+'</b><i style="width:'+(c[x]/items.length*100)+'%"></i></div>').join(""));return;}
    if(a==="calc"){let ownedNow=items.filter(x=>has(owned,x)),value=ownedNow.reduce((n,x)=>n+x.price,0);panel('<h3>Shop value calculator</h3><p>Based on items you marked as owned.</p><div class="feature-metrics"><div><b>'+value.toLocaleString()+'</b><span>V-Bucks owned value</span></div><div><b>'+ownedNow.length+'</b><span>Owned items in today’s shop</span></div></div>');return;}
    if(a==="recent"){let r=recent.map(k=>items.find(x=>key(x)===k)).filter(Boolean);panel('<h3>Recently viewed</h3>'+(r.length?r.map(x=>'<p>'+safe(x.name)+' — '+x.price+' V-Bucks</p>').join(""):'<p>Open an item to add it here.</p>'));return;}
    if(a==="alerts"){let enabled=read(K.alerts,false);save(K.alerts,!enabled);if(!enabled&&"Notification"in window&&Notification.permission==="default")Notification.requestPermission();panel('<h3>Shop alerts</h3><p>'+(enabled?'Alerts turned off.':'Alerts enabled on this device. Allow browser notifications if you want system alerts.')+'</p>');}
  }
  const oldVisible=getVisibleItems;
  getVisibleItems=function(){
    let out=oldVisible();
    if(favOnly)out=out.filter(x=>has(fav,x));
    if(ownedOnly)out=out.filter(x=>has(owned,x));
    let series=$("seriesFilter")?.value||"",set=$("setFilter")?.value||"",date=$("releaseFilter")?.value||"";
    if(series)out=out.filter(x=>x.series===series);
    if(set)out=out.filter(x=>x.setName===set);
    if(date==="yes")out=out.filter(x=>!!x.releaseDate);
    if(date==="no")out=out.filter(x=>!x.releaseDate);
    return out;
  };
  const oldRender=render;
  render=function(){oldRender();counts();};
  const oldOpen=openItemModal;
  openItemModal=function(uid){
    let x=items.find(y=>y.uid===uid);
    if(x){recent=[key(x),...recent.filter(y=>y!==key(x))].slice(0,12);save(K.recent,recent);}
    oldOpen(uid);
    if(x){
      let history=seen[key(x)] || (x.legacyItemId ? seen[String(x.legacyItemId)] : null);
      if(history){let box=document.createElement("div");box.className="modal-history";box.innerHTML="<small>Return tracker · this device</small><strong>Tracked since "+new Date(history.first).toLocaleDateString()+"</strong><span>Seen in "+history.count+" shop checks since tracking began.</span>";$("modalContent").appendChild(box);}
      let art=$("modalContent").querySelector(".modal-art");if(art){art.title="Click to zoom";art.addEventListener("click",()=>art.classList.toggle("zoomed"));}
    }
  };
  const originalInit=init;
  init=async function(){
    toolbar();
    let g=$("grid");g.innerHTML='<div class="skeleton-grid">'+Array.from({length:8},()=>'<div class="skeleton-card"><i></i><b></b><span></span></div>').join("")+'</div>';
    await originalInit();
    let series=[...new Set(items.map(x=>x.series).filter(Boolean))],sets=[...new Set(items.map(x=>x.setName).filter(Boolean))];
    [["seriesFilter",series,"All series"],["setFilter",sets,"All sets"]].forEach(([id,values,label])=>{let s=$(id);if(!s)return;s.innerHTML='<option value="">'+label+'</option>'+values.sort().map(v=>'<option>'+safe(v)+'</option>').join("");});
    let now=Date.now(),changed=false;
    items.forEach(x=>{let k=key(x);if(!seen[k]){seen[k]={first:now,last:now,count:1};changed=true;}else if(now-seen[k].last>20*3600000){seen[k].last=now;seen[k].count++;changed=true;}});
    if(changed)save(K.seen,seen);
    if(location.hash.startsWith("#item=")){let wanted=decodeURIComponent(location.hash.slice(6));let found=items.find(x=>key(x)===wanted);if(found)setTimeout(()=>openItemModal(found.uid),350);}
    if(read(K.alerts,false)&&"Notification"in window&&Notification.permission==="granted"){let n=items.filter(x=>x.isNew).length,day=new Date().toISOString().slice(0,10),last=localStorage.getItem("fracture_last_alert_day");if(n&&last!==day){new Notification("Fracture.gg shop update",{body:n+" new items marked today."});localStorage.setItem("fracture_last_alert_day",day);}}
  };
  $("grid").addEventListener("click",e=>{
    let b=e.target.closest("[data-fav],[data-owned],[data-copy]");if(!b)return;
    let x=items.find(y=>y.uid===Object.values(b.dataset)[0]);if(!x)return;
    if((b.dataset.fav||b.dataset.owned)&&!window.__fractureGoogleConnected){e.preventDefault();e.stopPropagation();showGoogleConnectAlert();return;}
    if(b.dataset.fav){
      const nextFav=has(fav,x)?fav.filter(k=>k!==key(x)&&k!==String(x.legacyItemId||"")):[...fav,key(x)];
      b.disabled=true;
      saveCollectionToCloud("favorite",nextFav).then(()=>{fav=nextFav;render();}).catch(error=>{
        console.error("Favorite cloud save failed:",error);
        showFractureAlert("Could not save Favorite to your account: "+error.message);
      }).finally(()=>{if(b.isConnected)b.disabled=false;});
    }
    if(b.dataset.owned){
      const nextOwned=has(owned,x)?owned.filter(k=>k!==key(x)&&k!==String(x.legacyItemId||"")):[...owned,key(x)];
      b.disabled=true;
      saveCollectionToCloud("owned",nextOwned).then(()=>{owned=nextOwned;render();}).catch(error=>{
        console.error("Owned cloud save failed:",error);
        showFractureAlert("Could not save Owned to your account: "+error.message);
      }).finally(()=>{if(b.isConnected)b.disabled=false;});
    }
    if(b.dataset.copy){navigator.clipboard?.writeText(x.name);b.textContent="Copied";}
  });
  window.addEventListener("fracture:collections-updated",()=>{
    fav=readLocalCollection("favorite");owned=readLocalCollection("owned");render();
  });
  document.addEventListener("DOMContentLoaded",toolbar);
  const styleGrid=()=>{let g=$("grid");if(g)g.classList.toggle("list-view",list);};
  setTimeout(styleGrid,0);
  const obs=new MutationObserver(()=>{let n=items.length;if(!n)return;items.forEach(x=>{if(!x.series)x.series="";if(!x.setName)x.setName="";});});
  obs.observe($("grid"),{childList:true});
  init();
})();

/* Additional free discovery tools */
(() => {
  const toolbar=document.getElementById("featureToolbar");
  if(!toolbar||toolbar.dataset.extraTools==="1")return;
  toolbar.dataset.extraTools="1";
  toolbar.querySelector(".feature-actions")?.insertAdjacentHTML("beforeend","<button data-tool=\"set-explorer\">🧩 Set explorer</button><button data-tool=\"combo\">🎨 Combo builder</button><button data-tool=\"calendar\">▦ Shop calendar</button><button data-tool=\"collection\">🏆 Collection progress</button><button data-tool=\"compare\">⇄ Compare items</button><button data-tool=\"outfit\">🎲 Random outfit</button>");
  const panel=document.getElementById("featurePanel");
  const esc=v=>safe(String(v??""));
  const k=x=>String(x.itemId||x.uid||x.name);
  const opts=(arr,placeholder)=>'<option value="">'+esc(placeholder)+'</option>'+arr.map(x=>'<option value="'+esc(x.uid)+'">'+esc(x.name)+'</option>').join("");
  const show=html=>{panel.innerHTML=html;panel.hidden=false;panel.scrollIntoView({behavior:"smooth",block:"nearest"});};
  const ofType=t=>items.filter(x=>x.type===t).sort((a,b)=>a.name.localeCompare(b.name));
  const archiveKey="fracture_shop_calendar_v1";
  try{const a=JSON.parse(localStorage.getItem(archiveKey)||"{}");a[new Date().toISOString().slice(0,10)]={count:items.length,names:items.map(x=>x.name).slice(0,250)};localStorage.setItem(archiveKey,JSON.stringify(a));}catch(e){}
  function setExplorer(){const sets=[...new Set(items.map(x=>x.setName).filter(Boolean))].sort();show('<h3>Set Explorer</h3><p>Discover other cosmetics from a set that appear in today’s shop.</p><select id="setExplorerSelect"><option value="">Choose a set</option>'+sets.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join("")+'</select><div id="setExplorerResults" class="extra-results"></div>');document.getElementById("setExplorerSelect").addEventListener("change",e=>{const found=items.filter(x=>x.setName===e.target.value);document.getElementById("setExplorerResults").innerHTML=found.length?found.map(x=>'<div class="extra-item">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':'')+'<span>'+esc(x.name)+'</span><b>'+x.price.toLocaleString()+' V-Bucks</b></div>').join(""):'<p>No matching set items in today’s shop.</p>';});}
  function combo(){const f=[["Outfit","outfit"],["Back Bling","backpack"],["Pickaxe","pickaxe"],["Glider","glider"]];show('<h3>Cosmetic Combo Builder</h3><p>Build a loadout from cosmetics currently available in the shop.</p><div class="extra-select-grid">'+f.map(([l,t])=>'<label>'+l+'<select data-combo="'+t+'">'+opts(ofType(t),"Choose "+l)+'</select></label>').join("")+'</div><div id="comboPreview" class="extra-results">Choose cosmetics to build your combo.</div><button type="button" class="extra-primary" id="saveCombo">Copy combo summary</button>');const chosen=()=>f.map(([l,t])=>{const s=panel.querySelector('[data-combo="'+t+'"]');return s.value?l+": "+s.selectedOptions[0].textContent:null;}).filter(Boolean);const update=()=>{const a=chosen();document.getElementById("comboPreview").innerHTML=a.length?a.map(x=>'<div class="extra-item"><span>'+esc(x)+'</span></div>').join(""):'Choose cosmetics to build your combo.';};panel.querySelectorAll("[data-combo]").forEach(s=>s.addEventListener("change",update));document.getElementById("saveCombo").addEventListener("click",()=>{const t=chosen().join("\n");if(t)navigator.clipboard?.writeText(t);});}
  function calendar(){let a={};try{a=JSON.parse(localStorage.getItem(archiveKey)||"{}");}catch(e){}const days=Object.entries(a).sort((x,y)=>y[0].localeCompare(x[0]));show('<h3>Shop Calendar</h3><p>Daily shop snapshots saved on this device, starting with your first visit after this update.</p>'+(days.length?'<div class="calendar-list">'+days.map(([d,v])=>'<details><summary>'+esc(d)+' <b>'+Number(v.count||0)+' items</b></summary><div class="calendar-items">'+(v.names||[]).map(esc).join(" · ")+'</div></details>').join("")+'</div>':'<p>No saved shop days yet.</p>'));}
  function collection(){const got=items.filter(x=>owned.includes(k(x))),pct=items.length?Math.round(got.length/items.length*100):0,types=[...new Set(items.map(x=>x.type))].sort();show('<h3>Collection Progress</h3><p>Progress for items in today’s shop only. Owned items are saved on this device.</p><div class="collection-progress"><div><b>'+got.length+' / '+items.length+'</b><span>Owned in today’s shop</span></div><strong>'+pct+'%</strong></div><div class="extra-progress"><i style="width:'+pct+'%"></i></div>'+types.map(t=>{const all=items.filter(x=>x.type===t),n=all.filter(x=>owned.includes(k(x))).length;return '<div class="stat-line"><span>'+esc(TYPE_LABELS[t]||t)+'</span><b>'+n+'/'+all.length+'</b><i style="width:'+(all.length?n/all.length*100:0)+'%"></i></div>';}).join(""));}
  function compare(){const a=items.slice().sort((x,y)=>x.name.localeCompare(y.name));show('<h3>Item Comparison</h3><p>Compare two items in today’s shop.</p><div class="extra-select-grid"><label>First item<select id="compareA">'+opts(a,"Choose first item")+'</select></label><label>Second item<select id="compareB">'+opts(a,"Choose second item")+'</select></label></div><div id="compareResults" class="extra-results">Choose two items to compare.</div>');const update=()=>{const x=items.find(z=>z.uid===document.getElementById("compareA").value),y=items.find(z=>z.uid===document.getElementById("compareB").value);if(!x||!y){document.getElementById("compareResults").textContent="Choose two items to compare.";return;}const rows=[["Price",z=>z.price.toLocaleString()+" V-Bucks"],["Rarity",z=>z.rarityLabel],["Type",z=>TYPE_LABELS[z.type]||z.type],["Season",z=>z.seasonLabel||"N/A"],["Set",z=>z.setName||"N/A"]];document.getElementById("compareResults").innerHTML='<div class="compare-grid"><b>Attribute</b><b>'+esc(x.name)+'</b><b>'+esc(y.name)+'</b>'+rows.map(([l,fn])=>'<span>'+l+'</span><span>'+esc(fn(x))+'</span><span>'+esc(fn(y))+'</span>').join("")+'</div>';};["compareA","compareB"].forEach(id=>document.getElementById(id).addEventListener("change",update));}
  function outfit(){const a=ofType("outfit");if(!a.length){show('<h3>Random Outfit Picker</h3><p>No outfits are available in today’s shop.</p>');return;}const x=a[Math.floor(Math.random()*a.length)];show('<h3>Random Outfit Picker</h3><p>A random outfit from today’s shop:</p><div class="random-outfit">'+(x.img?'<img src="'+esc(x.img)+'" alt="'+esc(x.name)+'">':'')+'<div><b>'+esc(x.name)+'</b><span>'+esc(x.rarityLabel)+' · '+x.price.toLocaleString()+' V-Bucks</span></div></div><button type="button" class="extra-primary" id="anotherOutfit">Pick another</button><button type="button" class="extra-secondary" id="openOutfit">View item</button>');document.getElementById("anotherOutfit").addEventListener("click",outfit);document.getElementById("openOutfit").addEventListener("click",()=>openItemModal(x.uid));}
  toolbar.addEventListener("click",e=>{const b=e.target.closest("[data-tool]");if(!b)return;switch(b.dataset.tool){case"set-explorer":setExplorer();break;case"combo":combo();break;case"calendar":calendar();break;case"collection":collection();break;case"compare":compare();break;case"outfit":outfit();break;}});
})();


/* My Locker, Wishlist, Profile sharing, Shop Analytics and smart discovery */
(() => {
  const toolbar=document.getElementById("featureToolbar");
  const panel=document.getElementById("featurePanel");
  if(!toolbar||!panel||toolbar.dataset.communityTools==="1")return;
  toolbar.dataset.communityTools="1";
  const actions=toolbar.querySelector(".feature-actions");
  actions.insertAdjacentHTML("beforeend",
    '<button data-tool="locker">🗄️ My Locker</button>'+
    '<button data-tool="wishlist">☆ Wishlist <b id="wishlistCount">0</b></button>'+
    '<button data-tool="profile">👤 My Profile</button>'+
    '<button data-tool="analytics">▤ Shop analytics</button>'+
    '<button data-tool="share-collection">↗ Share collection</button>');
  const read=(key,def=[])=>{try{return JSON.parse(localStorage.getItem(key))??def;}catch(_){return def;}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));}catch(_){}};
  const ident=x=>String(x.itemId||x.uid||x.name);
  const favs=()=>readLocalCollection("favorite");
  const owned=()=>readLocalCollection("owned");
  let wishlist=readLocalCollection("wishlist");
  const matches=(arr,x)=>arr.includes(ident(x))||(x.legacyItemId&&arr.includes(String(x.legacyItemId)));
  const esc=x=>safe(String(x??""));
  const show=html=>{panel.innerHTML=html;panel.hidden=false;panel.scrollIntoView({behavior:"smooth",block:"nearest"});};
  const itemRows=(keys,empty)=>{const found=(keys||[]).map(k=>items.find(x=>ident(x)===String(k)||String(x.legacyItemId||"")===String(k))).filter(Boolean);return found.length?'<div class="extra-results">'+found.map(x=>'<div class="extra-item">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':'')+'<span>'+esc(x.name)+'</span><b>'+Number(x.price||0).toLocaleString()+' V-Bucks</b><button type="button" data-remove-wish="'+esc(ident(x))+'" aria-label="Remove">×</button></div>').join("")+'</div>':'<p>'+empty+'</p>';};
  const refreshCount=()=>{const el=document.getElementById("wishlistCount");if(el)el.textContent=wishlist.length;};
  function locker(){
    const f=favs(),o=owned();
    show('<h3>My Locker</h3><p>Your personal collection, synced to your Fracture account when signed in.</p><div class="feature-metrics"><div><b>'+o.length+'</b><span>Owned items</span></div><div><b>'+f.length+'</b><span>Favorites</span></div><div><b>'+wishlist.length+'</b><span>Wishlist</span></div></div><h4>Owned items</h4>'+itemRows(o,"You have not marked any items as owned yet.")+'<h4>Favorites</h4>'+itemRows(f,"You have not added any favorites yet.")+'<h4>Wishlist</h4>'+itemRows(wishlist,"Your wishlist is empty.")+'<button class="extra-primary" type="button" data-tool="share-collection">Share my collection</button>');
  }
  function wish(){
    const options=items.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(x=>'<option value="'+esc(ident(x))+'">'+esc(x.name)+'</option>').join("");
    show('<h3>Wishlist</h3><p>Keep track of cosmetics you want to get. Your wishlist syncs with your Fracture account when signed in.</p><div class="wishlist-add"><select id="wishlistSelect"><option value="">Choose an item from today’s shop</option>'+options+'</select><button type="button" class="extra-primary" id="addWishlist">Add item</button></div>'+itemRows(wishlist,"Your wishlist is empty. Add an item from today’s shop.") );
    document.getElementById("addWishlist")?.addEventListener("click",event=>{
      if(!window.__fractureGoogleConnected){showGoogleConnectAlert();return;}
      const button=event.currentTarget,v=document.getElementById("wishlistSelect").value;
      if(!v||wishlist.includes(v))return;
      const nextWishlist=[...wishlist,v];button.disabled=true;
      saveCollectionToCloud("wishlist",nextWishlist).then(()=>{wishlist=nextWishlist;refreshCount();wish();}).catch(error=>{
        console.error("Wishlist cloud save failed:",error);
        showFractureAlert("Could not save Wishlist to your account: "+error.message);
      }).finally(()=>{if(button.isConnected)button.disabled=false;});
    });
  }
  function analytics(){
    const total=items.length,spend=items.reduce((n,x)=>n+Number(x.price||0),0),rarities={};
    items.forEach(x=>{const r=x.rarityLabel||x.rarity||"Other";rarities[r]=(rarities[r]||0)+1;});
    const bars=Object.entries(rarities).sort((a,b)=>b[1]-a[1]).map(([name,n])=>'<div class="analytics-line"><div><span>'+esc(name)+'</span><b>'+n+'</b></div><i><span style="width:'+(total?n/total*100:0)+'%"></span></i></div>').join("");
    const types={};items.forEach(x=>{const t=TYPE_LABELS[x.type]||x.type||"Other";types[t]=(types[t]||0)+1;});
    const typeRows=Object.entries(types).sort((a,b)=>b[1]-a[1]).map(([name,n])=>'<div class="analytics-type"><span>'+esc(name)+'</span><b>'+n+'</b></div>').join("");
    show('<h3>Shop Analytics</h3><p>Live breakdown of the current Item Shop.</p><div class="feature-metrics"><div><b>'+total+'</b><span>Cosmetics</span></div><div><b>'+spend.toLocaleString()+'</b><span>Total V-Bucks</span></div><div><b>'+Object.keys(rarities).length+'</b><span>Rarity types</span></div></div><h4>Rarity breakdown</h4>'+bars+'<h4>Cosmetic types</h4><div class="analytics-types">'+typeRows+'</div>');
  }
  async function profile(){
    const f=favs(),o=owned();
    let user=null,settings=null;
    try{
      user=await getCollectionUser();
      if(user){
        const result=await supabaseClient.from("collection_settings").select("*").eq("user_id",user.id).maybeSingle();
        if(result.error)throw result.error;
        settings=result.data;
      }
    }catch(error){console.error("Could not load collection settings:",error);}
    const metadata=user?.user_metadata||{};
    const name=metadata.fracture_username||metadata.full_name||user?.email?.split("@")[0]||"Fracture player";
    const avatar=metadata.avatar_url||metadata.picture||"";
    const enabled=!!settings?.is_public;
    show('<h3>My Profile & Privacy</h3>' +(user?'<div class="collection-privacy-settings"><label><input type="checkbox" id="collectionPublic" '+(enabled?'checked':'')+'> Make my collection public</label><p>Your collection is private by default. Choose exactly which sections visitors can see.</p><label><input type="checkbox" id="showOwned" '+(settings?.show_owned?'checked':'')+'> Show Owned items</label><label><input type="checkbox" id="showFavorites" '+(settings?.show_favorites?'checked':'')+'> Show Favorites</label><label><input type="checkbox" id="showWishlist" '+(settings?.show_wishlist?'checked':'')+'> Show Wishlist</label><button class="extra-primary" type="button" id="savePrivacySettings">Save privacy settings</button><small id="privacySaveStatus" aria-live="polite"></small><button class="extra-secondary" type="button" id="copyPublicProfile">Copy public profile link</button></div>':'<div class="collection-privacy-settings"><p>Connect your Google account to manage cloud collections and privacy.</p><button class="extra-primary" type="button" id="profileConnectGoogle">Connect with Google</button></div>') );
    document.getElementById("profileConnectGoogle")?.addEventListener("click",connectGoogleAccount);
     document.getElementById("savePrivacySettings")?.addEventListener("click",async()=>{
      const button=document.getElementById("savePrivacySettings"),status=document.getElementById("privacySaveStatus");
      button.disabled=true;button.textContent="Saving...";
      try{
        await saveCollectionSettings({
          username:metadata.fracture_username,
          is_public:document.getElementById("collectionPublic").checked,
          show_owned:document.getElementById("showOwned").checked,
          show_favorites:document.getElementById("showFavorites").checked,
          show_wishlist:document.getElementById("showWishlist").checked
        });
        status.textContent="Privacy settings saved.";
      }catch(error){status.textContent=error.message||"Could not save settings.";}
      finally{button.disabled=false;button.textContent="Save privacy settings";}
    });
    document.getElementById("copyPublicProfile")?.addEventListener("click",async()=>{
      const status=document.getElementById("privacySaveStatus");
      try{
        const {data:latest,error}=await supabaseClient.from("collection_settings").select("username,is_public").eq("user_id",user.id).single();
        if(error)throw error;
        if(!latest.is_public)throw new Error("Turn on public collection first.");
        if(!latest.username)throw new Error("Choose a Fracture username first.");
        const url=location.origin+location.pathname+"#profile="+encodeURIComponent(latest.username);
        await navigator.clipboard.writeText(url);
        status.textContent="Public profile link copied.";
      }catch(error){status.textContent=error.message||"Could not create link.";}
    });
  }
  async function share(){profile();}
  async function sharedProfile(){
    try{
      const username=decodeURIComponent(location.hash.slice(9)).trim();
      if(!username)return;
      const {data:settings,error}=await supabaseClient.from("collection_settings")
        .select("user_id,username,show_owned,show_favorites,show_wishlist,is_public")
        .eq("username",username).eq("is_public",true).maybeSingle();
      if(error)throw error;
      if(!settings){show('<h3>Private or unavailable collection</h3><p>This player has not made their collection public.</p>');return;}
      const {data:rows,error:rowsError}=await supabaseClient.from("collection_items")
        .select("item_id,item_name,item_image,collection_type")
        .eq("user_id",settings.user_id);
      if(rowsError)throw rowsError;
      const section=(type,visible,title)=>{
        if(!visible)return "";
        const selected=(rows||[]).filter(row=>row.collection_type===type);
        return '<h4>'+title+'</h4>'+(selected.length?'<div class="extra-results">'+selected.map(row=>'<div class="extra-item">'+(row.item_image?'<img src="'+esc(row.item_image)+'" alt="">':'')+'<span>'+esc(row.item_name)+'</span></div>').join("")+'</div>':'<p>No items shared in this section.</p>');
      };
      const total=(rows||[]).length;
      show('<h3>'+esc(settings.username)+'’s Collection</h3><p>Public Fracture.gg profile</p><div class="feature-metrics"><div><b>'+((rows||[]).filter(x=>x.collection_type==="owned").length)+'</b><span>Owned shared</span></div><div><b>'+((rows||[]).filter(x=>x.collection_type==="favorite").length)+'</b><span>Favorites shared</span></div><div><b>'+((rows||[]).filter(x=>x.collection_type==="wishlist").length)+'</b><span>Wishlist shared</span></div></div>'+section("owned",settings.show_owned,"Owned items")+section("favorite",settings.show_favorites,"Favorites")+section("wishlist",settings.show_wishlist,"Wishlist"));
    }catch(error){console.error("Could not load public collection:",error);show('<h3>Could not load collection</h3><p>Please try again later.</p>');}
  }
  toolbar.addEventListener("click",e=>{
    const b=e.target.closest("[data-tool]");if(!b)return;
    switch(b.dataset.tool){case"locker":locker();break;case"wishlist":wish();break;case"profile":profile();break;case"analytics":analytics();break;case"share-collection":share();break;}
  });
  panel.addEventListener("click",e=>{
    const b=e.target.closest("[data-remove-wish]");if(!b)return;
    const nextWishlist=wishlist.filter(k=>k!==b.dataset.removeWish);
    b.disabled=true;
    saveCollectionToCloud("wishlist",nextWishlist).then(()=>{wishlist=nextWishlist;refreshCount();wish();}).catch(error=>{
      console.error("Wishlist cloud removal failed:",error);
      showFractureAlert("Could not update Wishlist on your account: "+error.message);
    }).finally(()=>{if(b.isConnected)b.disabled=false;});
  });
  window.addEventListener("fracture:collections-updated",()=>{
    wishlist=readLocalCollection("wishlist");refreshCount();
  });
  refreshCount();
  if(location.hash.startsWith("#profile="))setTimeout(sharedProfile,700);
})();
