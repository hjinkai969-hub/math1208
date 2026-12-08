/**
 * 智慧商品關聯推薦系統 SmartPick
 * 離散數學核心模型：
 * 1. 集合論（Set Theory）：每位商品擁有特徵標籤集合 T_i，計算交集 |T_base ∩ T_cand| 加分。
 * 2. 有向關聯關係（Directed Relation R ⊆ P × P）：店端可設定「來源商品 -> 目標商品」的關聯分數 w(u, v) ∈ [0, 100]。
 * 3. 單品與多商品合併推薦：支援單一基準商品排序，以及購物車內多件商品累加計算。
 */

const STORAGE_KEYS = {
  PRODUCTS: "smartpick_products_v1",
  RELATIONS: "smartpick_relations_v1",
  ORDERS: "smartpick_orders_v1"
};

const ORDER_STEPS = ["待處理", "備貨中", "已出貨", "已完成"];

const DEFAULT_PRODUCTS = [
  // 3C 電腦
  { id: "PC-001", name: "高效能桌上型電腦主機", category: "3C 電腦", price: 24900, stock: 12, tags: ["電腦", "主機", "電競", "文書"] },
  { id: "PC-002", name: "27 吋 IPS 144Hz 螢幕", category: "3C 電腦", price: 6200, stock: 18, tags: ["電腦", "顯示器", "電競", "視覺"] },
  { id: "PC-003", name: "無線機械式鍵盤", category: "3C 電腦", price: 2490, stock: 25, tags: ["電腦", "輸入裝置", "無線", "電競"] },
  { id: "PC-004", name: "人體工學無線滑鼠", category: "3C 電腦", price: 1390, stock: 30, tags: ["電腦", "輸入裝置", "無線", "人體工學"] },
  { id: "PC-005", name: "降噪電競耳機麥克風", category: "3C 電腦", price: 1980, stock: 20, tags: ["電腦", "音效", "電競", "降噪"] },

  // 露營用品
  { id: "CAMP-001", name: "四人自動速開帳篷", category: "露營用品", price: 4600, stock: 10, tags: ["戶外", "露營", "遮蔽", "家庭"] },
  { id: "CAMP-002", name: "充氣式加厚露營睡墊", category: "露營用品", price: 1580, stock: 22, tags: ["戶外", "露營", "睡眠", "保暖"] },
  { id: "CAMP-003", name: "可調式 LED 露營燈", category: "露營用品", price: 890, stock: 35, tags: ["戶外", "露營", "照明", "夜間"] },
  { id: "CAMP-004", name: "卡式瓦斯爐與擋風板組", category: "露營用品", price: 1450, stock: 16, tags: ["戶外", "露營", "烹飪", "炊具"] },
  { id: "CAMP-005", name: "蛋捲摺疊露營桌", category: "露營用品", price: 1850, stock: 14, tags: ["戶外", "露營", "便攜", "收納"] },

  // 化妝保養
  { id: "COS-001", name: "胺基酸溫和潔顏慕斯", category: "化妝保養", price: 480, stock: 40, tags: ["保養", "清潔", "保濕", "日常"] },
  { id: "COS-002", name: "神經醯胺修護保濕精華", category: "化妝保養", price: 1120, stock: 28, tags: ["保養", "保濕", "修護", "日常"] },
  { id: "COS-003", name: "SPF50+ 清爽防曬乳", category: "化妝保養", price: 650, stock: 32, tags: ["保養", "防曬", "戶外", "日常"] },
  { id: "COS-004", name: "持妝柔焦粉底液", category: "化妝保養", price: 890, stock: 24, tags: ["彩妝", "底妝", "日常"] },
  { id: "COS-005", name: "植萃卸妝水", category: "化妝保養", price: 520, stock: 30, tags: ["彩妝", "清潔", "卸妝", "日常"] },

  // 廚房家電
  { id: "KIT-001", name: "數位觸控氣炸鍋 5.5L", category: "廚房家電", price: 2990, stock: 15, tags: ["廚房", "家電", "烹飪", "低油"] },
  { id: "KIT-002", name: "氣炸鍋專用矽膠烤盤與烘焙紙組", category: "廚房家電", price: 390, stock: 50, tags: ["廚房", "烹飪", "清潔", "配件"] },
  { id: "KIT-003", name: "溫控手沖電茶壺", category: "廚房家電", price: 1680, stock: 19, tags: ["廚房", "家電", "飲品", "居家"] },

  // 居家生活
  { id: "HOME-001", name: "HEPA 空氣清淨機", category: "居家生活", price: 5490, stock: 11, tags: ["居家", "家電", "空氣", "健康"] },
  { id: "HOME-002", name: "空氣清淨機替換濾網", category: "居家生活", price: 1150, stock: 26, tags: ["居家", "空氣", "配件", "耗材"] },
  { id: "HOME-003", name: "記憶棉護頸午睡枕", category: "居家生活", price: 790, stock: 25, tags: ["居家", "睡眠", "人體工學", "休息"] },

  // 運動健身
  { id: "FIT-001", name: "TPE 加厚防滑瑜珈墊", category: "運動健身", price: 880, stock: 27, tags: ["運動", "健身", "伸展", "居家"] },
  { id: "FIT-002", name: "不鏽鋼大容量運動水壺 1000ml", category: "運動健身", price: 620, stock: 38, tags: ["運動", "戶外", "飲品", "便攜"] },
  { id: "FIT-003", name: "彈力阻力帶五件組", category: "運動健身", price: 450, stock: 40, tags: ["運動", "健身", "肌力", "便攜"] }
];

const DEFAULT_RELATIONS = {
  "PC-001": { "PC-002": 95, "PC-003": 90, "PC-004": 90, "PC-005": 80 },
  "PC-002": { "PC-001": 85, "PC-003": 75, "PC-004": 75 },
  "PC-003": { "PC-004": 88, "PC-001": 70 },
  "CAMP-001": { "CAMP-002": 95, "CAMP-003": 90, "CAMP-005": 82, "CAMP-004": 78 },
  "CAMP-002": { "CAMP-001": 85, "CAMP-003": 76, "HOME-003": 65 },
  "CAMP-004": { "CAMP-005": 86, "CAMP-003": 75, "KIT-002": 60 },
  "COS-001": { "COS-002": 92, "COS-003": 80, "COS-005": 78 },
  "COS-002": { "COS-001": 84, "COS-003": 86 },
  "COS-004": { "COS-005": 95, "COS-001": 75, "COS-003": 70 },
  "KIT-001": { "KIT-002": 96, "KIT-003": 62 },
  "HOME-001": { "HOME-002": 97, "HOME-003": 60 },
  "FIT-001": { "FIT-003": 88, "FIT-002": 82, "HOME-003": 65 }
};

let state = {
  products: [],
  relations: {},
  orders: [],
  selectedProductId: "PC-001",
  selectedCategory: "全部",
  searchQuery: "",
  recMode: "single", // "single" | "cart"
  graphCategory: "全部",
  graphFocusId: null,
  clientOrderQuery: "",
  budget: 8000,
  cart: [] // { productId, qty }
};

let pendingOverBudgetCheckout = false;
let lastNotifiedOverAmount = 0;

function loadState() {
  const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  const savedRelations = localStorage.getItem(STORAGE_KEYS.RELATIONS);
  const savedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS);

  state.products = savedProducts ? JSON.parse(savedProducts) : structuredClone(DEFAULT_PRODUCTS);
  state.relations = savedRelations ? JSON.parse(savedRelations) : structuredClone(DEFAULT_RELATIONS);
  state.orders = savedOrders ? JSON.parse(savedOrders) : [];

  if (!state.products.some(p => p.id === state.selectedProductId) && state.products.length > 0) {
    state.selectedProductId = state.products[0].id;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
  localStorage.setItem(STORAGE_KEYS.RELATIONS, JSON.stringify(state.relations));
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
}

function formatPrice(num) {
  return `NT$ ${Number(num).toLocaleString("zh-Hant-TW")}`;
}

function getProductById(id) {
  return state.products.find(p => p.id === id) || null;
}

function getCartTotalAmount() {
  return state.cart.reduce((sum, entry) => {
    const prod = getProductById(entry.productId);
    return sum + (prod ? prod.price * entry.qty : 0);
  }, 0);
}

function openOverBudgetModal(totalAmount, budget, allowConfirmOrder = false) {
  const modal = document.getElementById("overBudgetModal");
  const detail = document.getElementById("overBudgetDetail");
  const btnConfirm = document.getElementById("btnModalConfirmOrder");
  if (!modal || !detail || !btnConfirm) return;

  const overBy = totalAmount - budget;
  detail.textContent =
    `目前購物車金額為 ${formatPrice(totalAmount)}，已超過設定預算 ${formatPrice(budget)} 共 ${formatPrice(overBy)}。` +
    (allowConfirmOrder ? " 請確認是否仍要送出此筆訂單？" : " 請留意預算上限或調整商品數量。");

  pendingOverBudgetCheckout = allowConfirmOrder;
  btnConfirm.style.display = allowConfirmOrder ? "inline-block" : "none";
  modal.classList.add("open");
}

function closeOverBudgetModal() {
  const modal = document.getElementById("overBudgetModal");
  if (modal) modal.classList.remove("open");
  pendingOverBudgetCheckout = false;
}

function checkOverBudgetNotice(totalAmount) {
  const budget = Math.max(0, Number(state.budget) || 0);
  if (totalAmount > budget) {
    if (totalAmount !== lastNotifiedOverAmount) {
      lastNotifiedOverAmount = totalAmount;
      openOverBudgetModal(totalAmount, budget, false);
    }
  } else {
    lastNotifiedOverAmount = 0;
  }
}

/**
 * 單一基準商品推薦：Score(u, v) = w(u, v) + 15 * |T_u ∩ T_v|
 */
function getRecommendationsForSingle(baseId) {
  const base = getProductById(baseId);
  if (!base) return [];

  const baseSet = new Set(base.tags.map(t => t.trim()));
  const directEdges = state.relations[baseId] || {};

  return state.products
    .filter(cand => cand.id !== baseId)
    .map(cand => {
      const candSet = new Set(cand.tags.map(t => t.trim()));
      const sharedTags = [...baseSet].filter(tag => candSet.has(tag));
      const directScore = Number(directEdges[cand.id] || 0);
      const setBonus = sharedTags.length * 15;
      const totalScore = directScore + setBonus;
      const reasons = [];
      if (directScore > 0) reasons.push(`關聯邊 ${directScore} 分`);
      if (sharedTags.length > 0) reasons.push(`交集標籤 {${sharedTags.join(", ")}} +${setBonus} 分`);
      return {
        product: cand,
        totalScore,
        reasonText: reasons.join("；")
      };
    })
    .filter(item => item.totalScore > 0)
    .sort((a, b) => b.totalScore - a.totalScore || a.product.price - b.product.price);
}

/**
 * 多商品購物車合併推薦：累加購物車內每件商品對候選商品的關聯邊與交集標籤加分（排除已在購物車者）
 */
function getRecommendationsForCart() {
  const cartIds = new Set(state.cart.map(c => c.productId));
  const sources = state.cart
    .map(c => ({ prod: getProductById(c.productId), qty: c.qty }))
    .filter(x => x.prod);

  if (sources.length === 0) return [];

  return state.products
    .filter(cand => !cartIds.has(cand.id))
    .map(cand => {
      const candSet = new Set(cand.tags.map(t => t.trim()));
      let totalScore = 0;
      const contributors = [];

      for (const { prod: src, qty } of sources) {
        const srcSet = new Set(src.tags.map(t => t.trim()));
        const shared = [...srcSet].filter(tag => candSet.has(tag));
        const edge = Number((state.relations[src.id] && state.relations[src.id][cand.id]) || 0);
        const bonus = shared.length * 15;
        const itemContribution = (edge + bonus) * Math.min(2, qty);

        if (itemContribution > 0) {
          totalScore += itemContribution;
          const parts = [];
          if (edge > 0) parts.push(`邊 ${edge}`);
          if (shared.length > 0) parts.push(`交集 {${shared.join(",")}} +${bonus}`);
          contributors.push(`${src.name}（${parts.join("、")}）`);
        }
      }

      return {
        product: cand,
        totalScore,
        reasonText: contributors.length > 0 ? `合併來源：${contributors.join(" | ")}` : ""
      };
    })
    .filter(item => item.totalScore > 0)
    .sort((a, b) => b.totalScore - a.totalScore || a.product.price - b.product.price);
}

function renderCategoryOptions() {
  const select = document.getElementById("categoryFilter");
  const graphSelect = document.getElementById("graphCategoryFilter");
  const categories = ["全部", ...new Set(state.products.map(p => p.category))];

  select.innerHTML = categories
    .map(cat => `<option value="${escapeHtml(cat)}" ${state.selectedCategory === cat ? "selected" : ""}>${escapeHtml(cat)}</option>`)
    .join("");

  graphSelect.innerHTML = categories
    .map(cat => `<option value="${escapeHtml(cat)}" ${state.graphCategory === cat ? "selected" : ""}>${escapeHtml(cat)}</option>`)
    .join("");
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = state.products.filter(p => {
    const matchCat = state.selectedCategory === "全部" || p.category === state.selectedCategory;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">找不到符合條件的商品。</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(p => {
      const isSelected = p.id === state.selectedProductId;
      return `
        <article class="product-card ${isSelected ? "selected" : ""}" data-id="${escapeHtml(p.id)}">
          <div>
            <span class="prod-cat">${escapeHtml(p.category)}</span>
            <div class="prod-title">${escapeHtml(p.name)}</div>
            <div class="prod-meta">編號：${escapeHtml(p.id)}｜庫存：${p.stock}</div>
            <div class="prod-price">${formatPrice(p.price)}</div>
            <div class="tag-row" style="margin-top:6px;">
              ${p.tags.map(tag => `<span class="tag">#${escapeHtml(tag)}</span>`).join("")}
            </div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-sm select-base-btn" data-id="${escapeHtml(p.id)}">看推薦</button>
            <button type="button" class="btn-sm add add-cart-btn" data-id="${escapeHtml(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>
              ${p.stock <= 0 ? "已售完" : "加入購物車"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRecommendations() {
  const list = document.getElementById("recommendationList");
  const badge = document.getElementById("activeBaseBadge");
  const ctxText = document.getElementById("recContextText");
  const modeSelect = document.getElementById("recModeSelect");
  modeSelect.value = state.recMode;

  let recs = [];

  if (state.recMode === "cart") {
    badge.textContent = `合併模式（購物車 ${state.cart.length} 項）`;
    if (state.cart.length === 0) {
      ctxText.textContent = "目前購物車為空，加入多件商品後將合併計算關聯推薦分數。";
      list.innerHTML = `<p class="muted">請先加入商品至購物車，或切換回「單一基準商品推薦」。</p>`;
      return;
    }
    const names = state.cart.map(c => getProductById(c.productId)?.name).filter(Boolean);
    ctxText.textContent = `依購物車內商品【${names.join("、")}】合併計算推薦分數：`;
    recs = getRecommendationsForCart();
  } else {
    const base = getProductById(state.selectedProductId);
    if (!base) {
      badge.textContent = "尚未選定基準商品";
      list.innerHTML = `<p class="muted">請先選擇一件商品。</p>`;
      return;
    }
    badge.textContent = `基準：${base.name}`;
    ctxText.textContent = `根據「${base.name}」（${base.category}）的關聯分數與集合交集計算：`;
    recs = getRecommendationsForSingle(base.id);
  }

  if (recs.length === 0) {
    list.innerHTML = `<p class="muted">目前尚無符合的關聯推薦，可至「店端管理後台」新增關聯分數或特徵標籤。</p>`;
    return;
  }

  list.innerHTML = recs
    .map(item => {
      const p = item.product;
      return `
        <div class="rec-item">
          <div>
            <span class="prod-cat">${escapeHtml(p.category)}</span>
            <strong>${escapeHtml(p.name)}</strong>
            <span class="prod-price">（${formatPrice(p.price)}）</span>
            <div class="muted">計算依據：${escapeHtml(item.reasonText)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="score-pill">總分 ${item.totalScore}</span>
            <button type="button" class="btn-sm add add-cart-btn" data-id="${escapeHtml(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>
              ${p.stock <= 0 ? "已售完" : "加入購物車"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

function addToCart(productId) {
  const prod = getProductById(productId);
  if (!prod || prod.stock <= 0) return;

  const existing = state.cart.find(item => item.productId === productId);
  const currentQty = existing ? existing.qty : 0;
  if (currentQty + 1 > prod.stock) {
    showFeedback("checkoutFeedback", `「${prod.name}」庫存僅剩 ${prod.stock} 件，無法再增加。`, false);
    return;
  }

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ productId, qty: 1 });
  }

  renderCart();
  checkOverBudgetNotice(getCartTotalAmount());
  if (state.recMode === "cart") {
    renderRecommendations();
  }
}

function changeCartQty(productId, delta) {
  const idx = state.cart.findIndex(item => item.productId === productId);
  if (idx === -1) return;

  const prod = getProductById(productId);
  const nextQty = state.cart[idx].qty + delta;

  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else if (prod && nextQty > prod.stock) {
    showFeedback("checkoutFeedback", `「${prod.name}」庫存上限為 ${prod.stock} 件。`, false);
    return;
  } else {
    state.cart[idx].qty = nextQty;
  }

  renderCart();
  checkOverBudgetNotice(getCartTotalAmount());
  if (state.recMode === "cart") {
    renderRecommendations();
  }
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const alertBox = document.getElementById("budgetAlert");
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");
  const diffEl = document.getElementById("budgetDiff");

  let totalQty = 0;
  let totalAmount = 0;

  if (state.cart.length === 0) {
    container.innerHTML = `<p class="muted">購物車目前是空的，歡迎挑選商品或參考下方關聯推薦。</p>`;
  } else {
    container.innerHTML = state.cart
      .map(entry => {
        const prod = getProductById(entry.productId);
        if (!prod) return "";
        const subtotal = prod.price * entry.qty;
        totalQty += entry.qty;
        totalAmount += subtotal;

        return `
          <div class="cart-row">
            <div>
              <div><strong>${escapeHtml(prod.name)}</strong></div>
              <div class="muted">${formatPrice(prod.price)} × ${entry.qty} = <strong>${formatPrice(subtotal)}</strong></div>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" onclick="changeCartQty('${escapeHtml(prod.id)}', -1)">-</button>
              <span>${entry.qty}</span>
              <button type="button" class="qty-btn" onclick="changeCartQty('${escapeHtml(prod.id)}', 1)">+</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const budget = Math.max(0, Number(state.budget) || 0);
  const diff = budget - totalAmount;

  countEl.textContent = `${totalQty} 件`;
  totalEl.textContent = formatPrice(totalAmount);
  diffEl.textContent = `${diff >= 0 ? "+" : "-"}${formatPrice(Math.abs(diff))}`;

  if (totalAmount > budget) {
    alertBox.className = "alert alert-over";
    alertBox.textContent = `⚠️ 預算警示：購物車總額（${formatPrice(totalAmount)}）已超出預算上限（${formatPrice(budget)}）${formatPrice(totalAmount - budget)}！`;
  } else {
    alertBox.className = "alert alert-ok";
    alertBox.textContent = `✅ 預算合規：目前剩餘可用預算 ${formatPrice(diff)}（上限 ${formatPrice(budget)}）。`;
  }
}

function handleCheckout(e) {
  e.preventDefault();

  const budget = Math.max(0, Number(state.budget) || 0);
  const currentTotal = getCartTotalAmount();

  if (currentTotal > budget && !pendingOverBudgetCheckout) {
    openOverBudgetModal(currentTotal, budget, true);
    return;
  }
  pendingOverBudgetCheckout = false;

  if (state.cart.length === 0) {
    showFeedback("checkoutFeedback", "購物車內沒有商品，請先加入商品再結帳。", false);
    return;
  }

  const buyerName = document.getElementById("buyerName").value.trim();
  const buyerEmail = document.getElementById("buyerEmail").value.trim();
  const buyerAddress = document.getElementById("buyerAddress").value.trim();

  const items = [];
  let total = 0;

  for (const entry of state.cart) {
    const prod = getProductById(entry.productId);
    if (!prod || entry.qty > prod.stock) {
      showFeedback("checkoutFeedback", `商品「${prod ? prod.name : entry.productId}」庫存不足，請調整數量。`, false);
      return;
    }
    items.push({
      productId: prod.id,
      name: prod.name,
      price: prod.price,
      qty: entry.qty,
      subtotal: prod.price * entry.qty
    });
    total += prod.price * entry.qty;
  }

  for (const it of items) {
    const prod = getProductById(it.productId);
    if (prod) prod.stock -= it.qty;
  }

  const order = {
    orderId: `ORD-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toLocaleString("zh-TW"),
    buyerName,
    buyerEmail,
    buyerAddress,
    budget: state.budget,
    overBudget: total > state.budget,
    total,
    status: "待處理",
    items
  };

  lastNotifiedOverAmount = 0;
  state.orders.unshift(order);
  state.cart = [];
  state.clientOrderQuery = order.orderId;
  const lookupInput = document.getElementById("orderLookupInput");
  if (lookupInput) lookupInput.value = order.orderId;

  saveState();
  document.getElementById("checkoutForm").reset();
  renderAll();
  showFeedback("checkoutFeedback", `🎉 訂單 ${order.orderId} 已送出！可在下方「4. 客人訂單狀態查詢」追蹤進度。`, true);
}

/* ==================== 客人訂單狀態查詢與取消 ==================== */

function getStatusBadgeClass(status) {
  switch (status) {
    case "備貨中":
      return "status-preparing";
    case "已出貨":
      return "status-shipped";
    case "已完成":
      return "status-done";
    case "已取消":
      return "alert-over";
    default:
      return "status-pending";
  }
}

/**
 * 僅「待處理」訂單可取消，並自動補回商品庫存
 */
function cancelClientOrder(orderId) {
  const ord = state.orders.find(o => o.orderId === orderId);
  if (!ord) return;

  if (ord.status !== "待處理") {
    showFeedback("checkoutFeedback", `訂單 ${ord.orderId} 目前為「${ord.status}」，僅「待處理」狀態可取消。`, false);
    return;
  }

  for (const item of ord.items || []) {
    const prod = getProductById(item.productId);
    if (prod) {
      prod.stock += Number(item.qty) || 0;
    }
  }

  ord.status = "已取消";
  ord.cancelledAt = new Date().toLocaleString("zh-TW");

  saveState();
  renderAll();
  showFeedback("checkoutFeedback", `✅ 訂單 ${ord.orderId} 已取消，並已自動補回對應商品庫存。`, true);
}

function renderClientOrderResults() {
  const container = document.getElementById("clientOrderResults");
  if (!container) return;

  const q = state.clientOrderQuery.trim().toLowerCase();

  if (state.orders.length === 0) {
    container.innerHTML = `<p class="muted">目前尚無任何訂單紀錄，結帳送出訂單後即可在此查詢狀態。</p>`;
    return;
  }

  const matched = q
    ? state.orders.filter(
        ord =>
          ord.orderId.toLowerCase().includes(q) ||
          ord.buyerName.toLowerCase().includes(q) ||
          ord.buyerEmail.toLowerCase().includes(q)
      )
    : state.orders;

  if (matched.length === 0) {
    container.innerHTML = `<p class="muted">找不到符合「${escapeHtml(state.clientOrderQuery)}」的訂單，請確認訂單編號或收件人資訊。</p>`;
    return;
  }

  container.innerHTML = matched
    .map(ord => {
      const isCancelled = ord.status === "已取消";
      const canCancel = ord.status === "待處理";
      const currentIdx = Math.max(0, ORDER_STEPS.indexOf(ord.status));
      const stepsHtml = isCancelled
        ? `<div class="alert alert-over" style="margin:10px 0 0;">此訂單已於 ${escapeHtml(ord.cancelledAt || "近期")} 取消，商品庫存已自動補回。</div>`
        : `<div class="progress-steps" aria-label="訂單配送進度">${ORDER_STEPS.map((step, idx) => {
            let cls = "step-chip";
            if (idx < currentIdx) cls += " done";
            else if (idx === currentIdx) cls += " current";
            return `<div class="${cls}">${idx + 1}. ${escapeHtml(step)}</div>`;
          }).join("")}</div>`;

      const actionHtml = canCancel
        ? `<button type="button" class="btn-cancel-order" onclick="cancelClientOrder('${escapeHtml(ord.orderId)}')">取消訂單</button>`
        : `<span class="muted">${isCancelled ? "已取消" : "已進入處理流程，無法取消"}</span>`;

      return `
        <div class="order-card" style="flex-direction:column;align-items:stretch;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
            <div>
              <div>
                <strong>訂單編號：${escapeHtml(ord.orderId)}</strong>
                <span class="status-pill ${getStatusBadgeClass(ord.status)}">${escapeHtml(ord.status)}</span>
                ${ord.overBudget ? `<span class="score-pill">超預算訂單</span>` : ""}
              </div>
              <div class="muted">下單時間：${escapeHtml(ord.createdAt)}｜收件人：${escapeHtml(ord.buyerName)}（${escapeHtml(ord.buyerEmail)}）</div>
              <div class="muted">配送地址：${escapeHtml(ord.buyerAddress)}</div>
            </div>
            <div style="text-align:right;">
              <div class="prod-price">${formatPrice(ord.total)}</div>
              <div style="margin-top:6px;">${actionHtml}</div>
            </div>
          </div>
          <div style="font-size:0.88rem;">
            購買明細：${ord.items.map(i => `${escapeHtml(i.name)} × ${i.qty}（${formatPrice(i.subtotal)}）`).join("、")}
          </div>
          ${stepsHtml}
        </div>
      `;
    })
    .join("");
}

/* ==================== 店端管理後台功能 ==================== */

function handleAddProduct(e) {
  e.preventDefault();
  const id = document.getElementById("newProdId").value.trim().toUpperCase();
  const name = document.getElementById("newProdName").value.trim();
  const category = document.getElementById("newProdCategory").value;
  const price = Number(document.getElementById("newProdPrice").value);
  const stock = Number(document.getElementById("newProdStock").value);
  const tagsRaw = document.getElementById("newProdTags").value;

  const dupId = state.products.some(p => p.id.toLowerCase() === id.toLowerCase());
  if (dupId) {
    showFeedback("addProductFeedback", `❌ 商品編號「${id}」已存在，請使用唯一編號。`, false);
    return;
  }

  const dupName = state.products.some(p => p.name.trim().toLowerCase() === name.toLowerCase());
  if (dupName) {
    showFeedback("addProductFeedback", `❌ 商品名稱「${name}」已存在，系統不允許重複商品。`, false);
    return;
  }

  const tags = [...new Set(tagsRaw.split(",").map(s => s.trim()).filter(Boolean))];
  if (tags.length === 0) tags.push(category);

  state.products.push({ id, name, category, price, stock, tags });
  saveState();

  document.getElementById("addProductForm").reset();
  renderAll();
  showFeedback("addProductFeedback", `✅ 已成功新增商品「${name}」（${id}）。`, true);
}

function populateRelationSelects() {
  const srcSel = document.getElementById("relSourceSelect");
  const tgtSel = document.getElementById("relTargetSelect");

  const optionsHtml = state.products
    .map(p => `<option value="${escapeHtml(p.id)}">[${escapeHtml(p.category)}] ${escapeHtml(p.name)} (${escapeHtml(p.id)})</option>`)
    .join("");

  srcSel.innerHTML = optionsHtml;
  tgtSel.innerHTML = optionsHtml;

  if (state.products.length > 1) {
    tgtSel.selectedIndex = 1;
  }
}

function handleSaveRelation(e) {
  e.preventDefault();
  const srcId = document.getElementById("relSourceSelect").value;
  const tgtId = document.getElementById("relTargetSelect").value;
  const score = Number(document.getElementById("relScoreInput").value);

  if (srcId === tgtId) {
    showFeedback("relationFeedback", "❌ 來源商品與目標商品不可相同（避免自反冗餘）。", false);
    return;
  }

  if (!state.relations[srcId]) state.relations[srcId] = {};
  if (score <= 0) {
    delete state.relations[srcId][tgtId];
  } else {
    state.relations[srcId][tgtId] = Math.min(100, Math.max(0, score));
  }

  saveState();
  renderRelationsList();
  renderRelationGraph();
  renderRecommendations();
  showFeedback("relationFeedback", `✅ 已更新關聯分數：${srcId} → ${tgtId}（${score} 分）。`, true);
}

function renderRelationsList() {
  const list = document.getElementById("relationList");
  const rows = [];

  for (const [srcId, targets] of Object.entries(state.relations)) {
    const srcProd = getProductById(srcId);
    if (!srcProd) continue;
    for (const [tgtId, score] of Object.entries(targets)) {
      const tgtProd = getProductById(tgtId);
      if (!tgtProd || Number(score) <= 0) continue;
      rows.push({ srcId, srcName: srcProd.name, tgtId, tgtName: tgtProd.name, score: Number(score) });
    }
  }

  rows.sort((a, b) => b.score - a.score);

  if (rows.length === 0) {
    list.innerHTML = `<p class="muted">目前尚無自訂關聯邊。</p>`;
    return;
  }

  list.innerHTML = rows
    .map(
      r => `
      <div class="relation-row">
        <div>
          <strong>${escapeHtml(r.srcName)}</strong> → <strong>${escapeHtml(r.tgtName)}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="score-pill">分數 ${r.score}</span>
          <button type="button" class="btn-sm" onclick="deleteRelation('${escapeHtml(r.srcId)}', '${escapeHtml(r.tgtId)}')">移除</button>
        </div>
      </div>
    `
    )
    .join("");
}

function deleteRelation(srcId, tgtId) {
  if (state.relations[srcId]) {
    delete state.relations[srcId][tgtId];
    saveState();
    renderRelationsList();
    renderRelationGraph();
    renderRecommendations();
  }
}

/**
 * 關聯圖視覺化節點連線（SVG 有向加權圖）
 */
function renderRelationGraph() {
  const svg = document.getElementById("relationGraphSvg");
  const focusText = document.getElementById("graphFocusText");
  const detailsEl = document.getElementById("graphEdgeDetails");
  if (!svg) return;

  const visibleProducts = state.products.filter(
    p => state.graphCategory === "全部" || p.category === state.graphCategory
  );
  const visibleIds = new Set(visibleProducts.map(p => p.id));

  const edges = [];
  for (const [srcId, targets] of Object.entries(state.relations)) {
    if (!visibleIds.has(srcId)) continue;
    for (const [tgtId, score] of Object.entries(targets)) {
      if (!visibleIds.has(tgtId) || Number(score) <= 0) continue;
      edges.push({ srcId, tgtId, score: Number(score) });
    }
  }

  const width = 960;
  const height = 440;
  const cx = width / 2;
  const cy = height / 2;
  const rx = Math.min(390, Math.max(150, width * 0.39));
  const ry = Math.min(165, Math.max(95, height * 0.36));

  const positions = new Map();
  visibleProducts.forEach((p, idx) => {
    const angle = (2 * Math.PI * idx) / Math.max(1, visibleProducts.length) - Math.PI / 2;
    positions.set(p.id, {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle),
      prod: p
    });
  });

  const defsHtml = `
    <defs>
      <marker id="arrowNormal" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94a3b8" />
      </marker>
      <marker id="arrowActive" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb" />
      </marker>
    </defs>
  `;

  const edgesSvg = edges
    .map(e => {
      const a = positions.get(e.srcId);
      const b = positions.get(e.tgtId);
      if (!a || !b) return "";
      const isHighlighted =
        !state.graphFocusId || e.srcId === state.graphFocusId || e.tgtId === state.graphFocusId;
      const stroke = state.graphFocusId && isHighlighted ? "#2563eb" : "#cbd5e1";
      const opacity = isHighlighted ? 0.95 : 0.16;
      const strokeWidth = state.graphFocusId && isHighlighted ? 2.4 : 1.5;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;

      return `
        <g opacity="${opacity}">
          <line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"
            stroke="${stroke}" stroke-width="${strokeWidth}"
            marker-end="${state.graphFocusId && isHighlighted ? "url(#arrowActive)" : "url(#arrowNormal)"}" />
          <text x="${mx.toFixed(1)}" y="${(my - 4).toFixed(1)}" text-anchor="middle"
            font-size="11" font-weight="700" fill="${state.graphFocusId && isHighlighted ? "#1d4ed8" : "#475569"}">
            ${e.score}
          </text>
        </g>
      `;
    })
    .join("");

  const nodesSvg = visibleProducts
    .map(p => {
      const pos = positions.get(p.id);
      const isFocus = state.graphFocusId === p.id;
      const shortName = p.name.length > 7 ? `${p.name.slice(0, 7)}…` : p.name;
      return `
        <g class="graph-node" data-id="${escapeHtml(p.id)}" style="cursor:pointer;"
           transform="translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})">
          <circle r="${isFocus ? 22 : 18}" fill="${isFocus ? "#2563eb" : "#0f766e"}"
            stroke="#ffffff" stroke-width="2.5" />
          <text y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">
            ${escapeHtml(shortName)}
          </text>
        </g>
      `;
    })
    .join("");

  svg.innerHTML = defsHtml + edgesSvg + nodesSvg;

  svg.querySelectorAll(".graph-node").forEach(nodeEl => {
    nodeEl.addEventListener("click", () => {
      const id = nodeEl.dataset.id;
      state.graphFocusId = state.graphFocusId === id ? null : id;
      renderRelationGraph();
    });
  });

  if (state.graphFocusId) {
    const focusProd = getProductById(state.graphFocusId);
    const outgoing = edges.filter(e => e.srcId === state.graphFocusId);
    const incoming = edges.filter(e => e.tgtId === state.graphFocusId);
    focusText.textContent = `目前聚焦節點：「${focusProd ? focusProd.name : state.graphFocusId}」（再點一次可取消聚焦）`;
    detailsEl.textContent =
      `出發連線（${outgoing.length}）：${outgoing.map(o => `→ ${getProductById(o.tgtId)?.name} (${o.score}分)`).join("、") || "無"}` +
      ` ｜ 連入連線（${incoming.length}）：${incoming.map(i => `← ${getProductById(i.srcId)?.name} (${i.score}分)`).join("、") || "無"}`;
  } else {
    focusText.textContent = "點擊任一節點可凸顯其出發／連入關聯邊，亦可篩選特定類別節點。";
    detailsEl.textContent = `目前顯示 ${visibleProducts.length} 個商品節點、${edges.length} 條有向關聯邊。`;
  }
}

/* ==================== 匯出 / 匯入 JSON & CSV ==================== */

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob(["\ufeff" + content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvEscape(val) {
  const s = String(val ?? "");
  return `"${s.replaceAll('"', '""')}"`;
}

function parseCsvLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      result.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function exportProductsJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    products: state.products,
    relations: state.relations
  };
  triggerDownload(JSON.stringify(payload, null, 2), "smartpick-products.json", "application/json;charset=utf-8");
  showFeedback("ioFeedback", "✅ 已匯出商品與關聯分數 JSON 檔。", true);
}

function exportProductsCsv() {
  const headers = ["id", "name", "category", "price", "stock", "tags", "relations_json"];
  const lines = [headers.map(csvEscape).join(",")];
  for (const p of state.products) {
    lines.push(
      [
        p.id,
        p.name,
        p.category,
        p.price,
        p.stock,
        (p.tags || []).join("|"),
        JSON.stringify(state.relations[p.id] || {})
      ]
        .map(csvEscape)
        .join(",")
    );
  }
  triggerDownload(lines.join("\n"), "smartpick-products.csv", "text/csv;charset=utf-8");
  showFeedback("ioFeedback", "✅ 已匯出商品 CSV 檔。", true);
}

function importProductsJsonFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      const incomingProducts = Array.isArray(data) ? data : data.products;
      if (!Array.isArray(incomingProducts)) throw new Error("格式不符");

      let added = 0;
      let skipped = 0;

      for (const item of incomingProducts) {
        if (!item || !item.id || !item.name) {
          skipped++;
          continue;
        }
        const dup = state.products.some(
          p => p.id.toLowerCase() === String(item.id).trim().toLowerCase() ||
               p.name.trim().toLowerCase() === String(item.name).trim().toLowerCase()
        );
        if (dup) {
          skipped++;
          continue;
        }
        state.products.push({
          id: String(item.id).trim().toUpperCase(),
          name: String(item.name).trim(),
          category: String(item.category || "居家生活").trim(),
          price: Math.max(1, Number(item.price) || 100),
          stock: Math.max(0, Number(item.stock) || 0),
          tags: Array.isArray(item.tags) ? item.tags.map(String) : []
        });
        added++;
      }

      if (data.relations && typeof data.relations === "object") {
        for (const [src, targets] of Object.entries(data.relations)) {
          if (!state.relations[src]) state.relations[src] = {};
          Object.assign(state.relations[src], targets);
        }
      }

      saveState();
      renderAll();
      showFeedback("ioFeedback", `✅ 商品 JSON 匯入完成：新增 ${added} 筆，略過重複或無效 ${skipped} 筆。`, true);
    } catch {
      showFeedback("ioFeedback", "❌ 商品 JSON 檔案格式錯誤，無法匯入。", false);
    }
  };
  reader.readAsText(file);
}

function importProductsCsvFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = String(reader.result).replace(/^\uFEFF/, "").trim();
      const lines = text.split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) throw new Error("無資料列");

      let added = 0;
      let skipped = 0;

      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        const [id, name, category, price, stock, tagsStr, relStr] = cols;
        if (!id || !name) {
          skipped++;
          continue;
        }
        const dup = state.products.some(
          p => p.id.toLowerCase() === id.trim().toLowerCase() ||
               p.name.trim().toLowerCase() === name.trim().toLowerCase()
        );
        if (dup) {
          skipped++;
          continue;
        }
        const normId = id.trim().toUpperCase();
        state.products.push({
          id: normId,
          name: name.trim(),
          category: (category || "居家生活").trim(),
          price: Math.max(1, Number(price) || 100),
          stock: Math.max(0, Number(stock) || 0),
          tags: (tagsStr || "").split("|").map(t => t.trim()).filter(Boolean)
        });
        if (relStr) {
          try {
            const parsedRel = JSON.parse(relStr);
            if (parsedRel && typeof parsedRel === "object") {
              state.relations[normId] = parsedRel;
            }
          } catch {
            // 忽略無效關聯字串
          }
        }
        added++;
      }

      saveState();
      renderAll();
      showFeedback("ioFeedback", `✅ 商品 CSV 匯入完成：新增 ${added} 筆，略過重複或無效 ${skipped} 筆。`, true);
    } catch {
      showFeedback("ioFeedback", "❌ 商品 CSV 檔案格式錯誤，無法匯入。", false);
    }
  };
  reader.readAsText(file);
}

function exportOrdersJson() {
  triggerDownload(JSON.stringify(state.orders, null, 2), "smartpick-orders.json", "application/json;charset=utf-8");
  showFeedback("ioFeedback", "✅ 已匯出訂單 JSON 檔。", true);
}

function exportOrdersCsv() {
  const headers = ["orderId", "createdAt", "buyerName", "buyerEmail", "buyerAddress", "total", "status", "itemsSummary"];
  const lines = [headers.map(csvEscape).join(",")];
  for (const ord of state.orders) {
    const summary = (ord.items || []).map(i => `${i.name}x${i.qty}`).join("; ");
    lines.push(
      [
        ord.orderId,
        ord.createdAt,
        ord.buyerName,
        ord.buyerEmail,
        ord.buyerAddress,
        ord.total,
        ord.status,
        summary
      ]
        .map(csvEscape)
        .join(",")
    );
  }
  triggerDownload(lines.join("\n"), "smartpick-orders.csv", "text/csv;charset=utf-8");
  showFeedback("ioFeedback", "✅ 已匯出訂單 CSV 檔。", true);
}

function importOrdersJsonFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const incoming = Array.isArray(parsed) ? parsed : parsed.orders;
      if (!Array.isArray(incoming)) throw new Error("格式不符");

      let added = 0;
      for (const ord of incoming) {
        if (!ord || !ord.orderId) continue;
        if (!state.orders.some(existing => existing.orderId === ord.orderId)) {
          state.orders.unshift({
            orderId: String(ord.orderId),
            createdAt: String(ord.createdAt || new Date().toLocaleString("zh-TW")),
            buyerName: String(ord.buyerName || "匯入客戶"),
            buyerEmail: String(ord.buyerEmail || ""),
            buyerAddress: String(ord.buyerAddress || ""),
            budget: Number(ord.budget) || 8000,
            overBudget: Boolean(ord.overBudget),
            total: Number(ord.total) || 0,
            status: String(ord.status || "待處理"),
            items: Array.isArray(ord.items) ? ord.items : []
          });
          added++;
        }
      }

      saveState();
      renderOrders();
      renderClientOrderResults();
      showFeedback("ioFeedback", `✅ 訂單 JSON 匯入完成：新增 ${added} 筆訂單。`, true);
    } catch {
      showFeedback("ioFeedback", "❌ 訂單 JSON 檔案格式錯誤，無法匯入。", false);
    }
  };
  reader.readAsText(file);
}

function importOrdersCsvFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = String(reader.result).replace(/^\uFEFF/, "").trim();
      const lines = text.split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) throw new Error("無資料列");

      let added = 0;
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        const [orderId, createdAt, buyerName, buyerEmail, buyerAddress, total, status, itemsSummary] = cols;
        if (!orderId) continue;
        if (!state.orders.some(o => o.orderId === orderId.trim())) {
          const parsedItems = (itemsSummary || "")
            .split(";")
            .map(s => s.trim())
            .filter(Boolean)
            .map(chunk => {
              const idx = chunk.lastIndexOf("x");
              const name = idx > 0 ? chunk.slice(0, idx) : chunk;
              const qty = idx > 0 ? Number(chunk.slice(idx + 1)) || 1 : 1;
              return { productId: "CSV", name, price: 0, qty, subtotal: 0 };
            });

          state.orders.unshift({
            orderId: orderId.trim(),
            createdAt: (createdAt || new Date().toLocaleString("zh-TW")).trim(),
            buyerName: (buyerName || "匯入客戶").trim(),
            buyerEmail: (buyerEmail || "").trim(),
            buyerAddress: (buyerAddress || "").trim(),
            budget: 8000,
            overBudget: false,
            total: Number(total) || 0,
            status: (status || "待處理").trim(),
            items: parsedItems
          });
          added++;
        }
      }

      saveState();
      renderOrders();
      renderClientOrderResults();
      showFeedback("ioFeedback", `✅ 訂單 CSV 匯入完成：新增 ${added} 筆訂單。`, true);
    } catch {
      showFeedback("ioFeedback", "❌ 訂單 CSV 檔案格式錯誤，無法匯入。", false);
    }
  };
  reader.readAsText(file);
}

function renderOrders() {
  const list = document.getElementById("orderList");
  const badge = document.getElementById("orderStatsBadge");
  badge.textContent = `共 ${state.orders.length} 筆訂單`;

  if (state.orders.length === 0) {
    list.innerHTML = `<p class="muted">目前尚無已送出的訂單。切換至「用戶端購物」加入商品並結帳後，訂單會即時出現在此處。</p>`;
    return;
  }

  list.innerHTML = state.orders
    .map(
      ord => `
      <div class="order-card">
        <div>
          <div>
            <strong>訂單編號：${escapeHtml(ord.orderId)}</strong>
            <span class="status-pill ${getStatusBadgeClass(ord.status)}">${escapeHtml(ord.status)}</span>
            ${ord.overBudget ? `<span class="score-pill">超預算結帳</span>` : ""}
          </div>
          <div class="muted">時間：${escapeHtml(ord.createdAt)}｜收件人：${escapeHtml(ord.buyerName)}（${escapeHtml(ord.buyerEmail)}）</div>
          <div class="muted">地址：${escapeHtml(ord.buyerAddress)}</div>
          <div style="margin-top:6px;font-size:0.88rem;">
            明細：${ord.items.map(i => `${escapeHtml(i.name)} × ${i.qty}（${formatPrice(i.subtotal)}）`).join("、")}
          </div>
        </div>
        <div style="text-align:right;">
          <div class="prod-price">${formatPrice(ord.total)}</div>
          <select onchange="updateOrderStatus('${escapeHtml(ord.orderId)}', this.value)" style="margin-top:6px;">
            <option value="待處理" ${ord.status === "待處理" ? "selected" : ""}>待處理</option>
            <option value="備貨中" ${ord.status === "備貨中" ? "selected" : ""}>備貨中</option>
            <option value="已出貨" ${ord.status === "已出貨" ? "selected" : ""}>已出貨</option>
            <option value="已完成" ${ord.status === "已完成" ? "selected" : ""}>已完成</option>
            <option value="已取消" ${ord.status === "已取消" ? "selected" : ""}>已取消</option>
          </select>
        </div>
      </div>
    `
    )
    .join("");
}

function updateOrderStatus(orderId, newStatus) {
  const ord = state.orders.find(o => o.orderId === orderId);
  if (ord) {
    const prevStatus = ord.status;
    if (prevStatus !== "已取消" && newStatus === "已取消") {
      for (const item of ord.items || []) {
        const prod = getProductById(item.productId);
        if (prod) prod.stock += Number(item.qty) || 0;
      }
      ord.cancelledAt = new Date().toLocaleString("zh-TW");
    }
    ord.status = newStatus;
    saveState();
    renderProducts();
    renderOrders();
    renderClientOrderResults();
  }
}

function showFeedback(elId, message, isOk) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = message;
  el.className = `feedback ${isOk ? "ok" : "err"}`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function switchView(viewName) {
  const clientView = document.getElementById("clientView");
  const merchantView = document.getElementById("merchantView");
  const btnClient = document.getElementById("btnClientView");
  const btnMerchant = document.getElementById("btnMerchantView");

  if (viewName === "merchant") {
    clientView.classList.remove("active");
    merchantView.classList.add("active");
    btnMerchant.classList.add("active");
    btnClient.classList.remove("active");
    renderRelationsList();
    renderRelationGraph();
    renderOrders();
  } else {
    merchantView.classList.remove("active");
    clientView.classList.add("active");
    btnClient.classList.add("active");
    btnMerchant.classList.remove("active");
    renderClientOrderResults();
  }
}

function renderAll() {
  renderCategoryOptions();
  renderProducts();
  renderRecommendations();
  renderCart();
  renderClientOrderResults();
  populateRelationSelects();
  renderRelationsList();
  renderRelationGraph();
  renderOrders();
}

function bindEvents() {
  document.getElementById("btnClientView").addEventListener("click", () => switchView("client"));
  document.getElementById("btnMerchantView").addEventListener("click", () => switchView("merchant"));

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.RELATIONS);
    localStorage.removeItem(STORAGE_KEYS.ORDERS);
    state.cart = [];
    state.graphFocusId = null;
    state.clientOrderQuery = "";
    lastNotifiedOverAmount = 0;
    pendingOverBudgetCheckout = false;
    const lookupInput = document.getElementById("orderLookupInput");
    if (lookupInput) lookupInput.value = "";
    loadState();
    renderAll();
    showFeedback("checkoutFeedback", "已還原為預設多品類商品與關聯分數。", true);
  });

  document.getElementById("categoryFilter").addEventListener("change", e => {
    state.selectedCategory = e.target.value;
    renderProducts();
  });

  document.getElementById("searchInput").addEventListener("input", e => {
    state.searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById("recModeSelect").addEventListener("change", e => {
    state.recMode = e.target.value;
    renderRecommendations();
  });

  document.getElementById("productGrid").addEventListener("click", e => {
    const addBtn = e.target.closest(".add-cart-btn");
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.id);
      return;
    }

    const selectBtn = e.target.closest(".select-base-btn");
    if (selectBtn) {
      e.stopPropagation();
      state.selectedProductId = selectBtn.dataset.id;
      state.recMode = "single";
      renderProducts();
      renderRecommendations();
      document.querySelector(".rec-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const card = e.target.closest(".product-card");
    if (card) {
      state.selectedProductId = card.dataset.id;
      state.recMode = "single";
      renderProducts();
      renderRecommendations();
    }
  });

  document.getElementById("recommendationList").addEventListener("click", e => {
    const addBtn = e.target.closest(".add-cart-btn");
    if (addBtn) {
      addToCart(addBtn.dataset.id);
    }
  });

  document.getElementById("budgetInput").addEventListener("input", e => {
    state.budget = Math.max(0, Number(e.target.value) || 0);
    renderCart();
    checkOverBudgetNotice(getCartTotalAmount());
  });

  document.getElementById("checkoutForm").addEventListener("submit", handleCheckout);

  // 客人訂單查詢事件
  document.getElementById("orderLookupForm")?.addEventListener("submit", e => {
    e.preventDefault();
    state.clientOrderQuery = document.getElementById("orderLookupInput")?.value || "";
    renderClientOrderResults();
  });

  document.getElementById("btnShowAllClientOrders")?.addEventListener("click", () => {
    state.clientOrderQuery = "";
    const lookupInput = document.getElementById("orderLookupInput");
    if (lookupInput) lookupInput.value = "";
    renderClientOrderResults();
  });

  document.getElementById("addProductForm").addEventListener("submit", handleAddProduct);
  document.getElementById("relationForm").addEventListener("submit", handleSaveRelation);

  document.getElementById("graphCategoryFilter").addEventListener("change", e => {
    state.graphCategory = e.target.value;
    state.graphFocusId = null;
    renderRelationGraph();
  });

  document.getElementById("btnClearGraphFocus").addEventListener("click", () => {
    state.graphFocusId = null;
    renderRelationGraph();
  });

  // 匯出 / 匯入按鈕
  document.getElementById("btnExportProductsJson").addEventListener("click", exportProductsJson);
  document.getElementById("btnExportProductsCsv").addEventListener("click", exportProductsCsv);
  document.getElementById("btnExportOrdersJson").addEventListener("click", exportOrdersJson);
  document.getElementById("btnExportOrdersCsv").addEventListener("click", exportOrdersCsv);

  document.getElementById("importProductsJsonInput").addEventListener("change", e => {
    if (e.target.files[0]) importProductsJsonFile(e.target.files[0]);
    e.target.value = "";
  });

  document.getElementById("importProductsCsvInput").addEventListener("change", e => {
    if (e.target.files[0]) importProductsCsvFile(e.target.files[0]);
    e.target.value = "";
  });

  document.getElementById("importOrdersJsonInput").addEventListener("change", e => {
    if (e.target.files[0]) importOrdersJsonFile(e.target.files[0]);
    e.target.value = "";
  });

  document.getElementById("importOrdersCsvInput").addEventListener("change", e => {
    if (e.target.files[0]) importOrdersCsvFile(e.target.files[0]);
    e.target.value = "";
  });

  // 預算超額通知彈窗按鈕
  document.getElementById("btnModalClose")?.addEventListener("click", closeOverBudgetModal);
  document.getElementById("btnModalConfirmOrder")?.addEventListener("click", () => {
    pendingOverBudgetCheckout = true;
    closeOverBudgetModal();
    document.getElementById("checkoutForm")?.requestSubmit();
  });
}

// 初始化執行
loadState();
bindEvents();
renderAll();
