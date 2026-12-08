/**
 * 智慧商品關聯推薦系統 SmartPick
 * 離散數學核心模型：
 * 1. 集合論（Set Theory）：每位商品擁有特徵標籤集合 T_i，計算交集 |T_base ∩ T_cand| 與 Jaccard 相似度。
 * 2. 有向關聯關係（Directed Relation R ⊆ P × P）：店端可設定「來源商品 -> 目標商品」的關聯分數 w(u, v) ∈ [0, 100]。
 * 3. 綜合關聯分數：Score(u, v) = w(u, v) + 15 * |T_u ∩ T_v|，依分數由高至低排序推薦。
 */

const STORAGE_KEYS = {
  PRODUCTS: "smartpick_products_v1",
  RELATIONS: "smartpick_relations_v1",
  ORDERS: "smartpick_orders_v1"
};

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

// 預設有向關聯分數：{ [sourceId]: { [targetId]: score } }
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
  budget: 8000,
  cart: [] // { productId, qty }
};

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

/**
 * 集合交集與關聯分數計算
 */
function getRecommendationsFor(baseId) {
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
      return {
        product: cand,
        directScore,
        setBonus,
        sharedTags,
        totalScore
      };
    })
    .filter(item => item.totalScore > 0)
    .sort((a, b) => b.totalScore - a.totalScore || a.product.price - b.product.price);
}

function renderCategoryOptions() {
  const select = document.getElementById("categoryFilter");
  const categories = ["全部", ...new Set(state.products.map(p => p.category))];
  select.innerHTML = categories
    .map(cat => `<option value="${escapeHtml(cat)}" ${state.selectedCategory === cat ? "selected" : ""}>${escapeHtml(cat)}</option>`)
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
  const base = getProductById(state.selectedProductId);

  if (!base) {
    badge.textContent = "尚未選定基準商品";
    list.innerHTML = `<p class="muted">請先選擇一件商品。</p>`;
    return;
  }

  badge.textContent = `基準：${base.name}`;
  ctxText.textContent = `根據「${base.name}」（${base.category}）的關聯分數與集合交集計算：`;

  const recs = getRecommendationsFor(base.id);
  if (recs.length === 0) {
    list.innerHTML = `<p class="muted">此商品目前尚無關聯推薦，可至「店端管理後台」新增關聯分數或特徵標籤。</p>`;
    return;
  }

  list.innerHTML = recs
    .map(item => {
      const p = item.product;
      const reasonParts = [];
      if (item.directScore > 0) reasonParts.push(`關聯邊 ${item.directScore} 分`);
      if (item.sharedTags.length > 0) reasonParts.push(`交集標籤 {${item.sharedTags.join(", ")}} +${item.setBonus} 分`);

      return `
        <div class="rec-item">
          <div>
            <span class="prod-cat">${escapeHtml(p.category)}</span>
            <strong>${escapeHtml(p.name)}</strong>
            <span class="prod-price">（${formatPrice(p.price)}）</span>
            <div class="muted">計算依據：${escapeHtml(reasonParts.join("；"))}</div>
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
    container.innerHTML = `<p class="muted">購物車目前是空的，歡迎挑選商品或參考右側／下方關聯推薦。</p>`;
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

  // 扣減店端庫存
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

  state.orders.unshift(order);
  state.cart = [];
  saveState();

  document.getElementById("checkoutForm").reset();
  renderAll();
  showFeedback("checkoutFeedback", `🎉 訂單 ${order.orderId} 已送出！可在「店端管理後台」查看與處理。`, true);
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

  // 唯一性驗證：編號與名稱皆不可重複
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
    renderRecommendations();
  }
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
            <span class="pill">${escapeHtml(ord.status)}</span>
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
    ord.status = newStatus;
    saveState();
    renderOrders();
  }
}

function showFeedback(elId, message, isOk) {
  const el = document.getElementById(elId);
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
    renderOrders();
  } else {
    merchantView.classList.remove("active");
    clientView.classList.add("active");
    btnClient.classList.add("active");
    btnMerchant.classList.remove("active");
  }
}

function renderAll() {
  renderCategoryOptions();
  renderProducts();
  renderRecommendations();
  renderCart();
  populateRelationSelects();
  renderRelationsList();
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
      renderProducts();
      renderRecommendations();
      return;
    }

    const card = e.target.closest(".product-card");
    if (card) {
      state.selectedProductId = card.dataset.id;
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
  });

  document.getElementById("checkoutForm").addEventListener("submit", handleCheckout);
  document.getElementById("addProductForm").addEventListener("submit", handleAddProduct);
  document.getElementById("relationForm").addEventListener("submit", handleSaveRelation);
}

// 初始化執行
loadState();
bindEvents();
renderAll();
