const STORAGE_KEY = "smartpick_state_v1";
const BASE_SHIPPING_FEE = 120;
const FREE_SHIPPING_THRESHOLD = 3000;
const ORDER_STAGES = ["待處理", "備貨中", "已出貨", "已完成"];

function createDefaultState() {
  return {
    view: "client",
    selectedProductId: "TECH-001",
    recMode: "single",
    categoryFilter: "ALL",
    searchQuery: "",
    budget: 8000,
    promoCode: "",
    appliedPromo: "",
    merchantPromo: {
      enabled: true,
      discountAmount: 0,
      discountPercent: 0,
      customCode: "",
      customCodeAmount: 0
    },
    paymentMethod: "信用卡",
    carrierType: "無載具／紙本發票",
    carrierNumber: "",
    includeHistoryInRec: true,
    historyIds: ["TECH-001"],
    clientOrderQuery: "",
    showAllClientOrders: true,
    graphCategoryFilter: "ALL",
    selectedGraphNodeId: null,
    cart: [
      { productId: "TECH-002", qty: 1 }
    ],
    products: [
      {
        id: "TECH-001",
        name: "高效能桌上型電腦主機",
        category: "3C電腦",
        price: 28900,
        stock: 12,
        active: true,
        tags: ["電腦", "主機", "效能", "電競"]
      },
      {
        id: "TECH-002",
        name: "27 吋 165Hz 護眼電競螢幕",
        category: "3C電腦",
        price: 6990,
        stock: 18,
        active: true,
        tags: ["電腦", "螢幕", "顯示", "護眼"]
      },
      {
        id: "TECH-003",
        name: "無線機械式鍵盤",
        category: "3C電腦",
        price: 2490,
        stock: 25,
        active: true,
        tags: ["電腦", "鍵盤", "無線", "輸入"]
      },
      {
        id: "TECH-004",
        name: "人體工學無線滑鼠",
        category: "3C電腦",
        price: 1390,
        stock: 30,
        active: true,
        tags: ["電腦", "滑鼠", "無線", "人體工學"]
      },
      {
        id: "TECH-005",
        name: "降噪電競耳機麥克風",
        category: "3C電腦",
        price: 1980,
        stock: 20,
        active: true,
        tags: ["電腦", "耳機", "降噪", "音效"]
      },
      {
        id: "CAMP-001",
        name: "四人自動速開帳篷",
        category: "露營用品",
        price: 4600,
        stock: 10,
        active: true,
        tags: ["露營", "帳篷", "戶外", "遮陽"]
      },
      {
        id: "CAMP-002",
        name: "充氣式加厚露營睡墊",
        category: "露營用品",
        price: 1580,
        stock: 22,
        active: true,
        tags: ["露營", "睡墊", "戶外", "睡眠"]
      },
      {
        id: "CAMP-003",
        name: "可調式 LED 露營燈",
        category: "露營用品",
        price: 890,
        stock: 35,
        active: true,
        tags: ["露營", "照明", "戶外", "夜間"]
      },
      {
        id: "CAMP-004",
        name: "卡式瓦斯爐與擋風板組",
        category: "露營用品",
        price: 1450,
        stock: 16,
        active: true,
        tags: ["露營", "炊具", "戶外", "烹飪"]
      },
      {
        id: "COS-001",
        name: "胺基酸溫和潔顏露",
        category: "化妝保養",
        price: 480,
        stock: 40,
        active: true,
        tags: ["保養", "清潔", "保濕", "日常"]
      },
      {
        id: "COS-002",
        name: "神經醯胺修護保濕精華",
        category: "化妝保養",
        price: 1120,
        stock: 28,
        active: true,
        tags: ["保養", "保濕", "修護", "精華"]
      },
      {
        id: "KIT-001",
        name: "數位觸控氣炸鍋 5.5L",
        category: "廚房家電",
        price: 3280,
        stock: 14,
        active: true,
        tags: ["廚房", "氣炸鍋", "料理", "家電"]
      },
      {
        id: "KIT-002",
        name: "氣炸鍋專用矽膠烤盤與烘焙紙組",
        category: "廚房家電",
        price: 420,
        stock: 50,
        active: true,
        tags: ["廚房", "氣炸鍋", "配件", "清潔"]
      },
      {
        id: "HOME-001",
        name: "HEPA 空氣清淨機替換濾網",
        category: "居家生活",
        price: 950,
        stock: 26,
        active: true,
        tags: ["居家", "濾網", "空氣", "耗材"]
      },
      {
        id: "FIT-001",
        name: "加厚防滑瑜珈墊 10mm",
        category: "運動健身",
        price: 790,
        stock: 24,
        active: true,
        tags: ["健身", "瑜珈", "防滑", "居家"]
      }
    ],
    relations: [
      { source: "TECH-001", target: "TECH-002", weight: 95 },
      { source: "TECH-001", target: "TECH-003", weight: 85 },
      { source: "TECH-001", target: "TECH-004", weight: 82 },
      { source: "TECH-002", target: "TECH-005", weight: 70 },
      { source: "TECH-003", target: "TECH-004", weight: 78 },
      { source: "CAMP-001", target: "CAMP-002", weight: 92 },
      { source: "CAMP-001", target: "CAMP-003", weight: 84 },
      { source: "CAMP-002", target: "CAMP-004", weight: 65 },
      { source: "COS-001", target: "COS-002", weight: 90 },
      { source: "KIT-001", target: "KIT-002", weight: 94 },
      { source: "FIT-001", target: "HOME-001", weight: 55 }
    ],
    orders: [
      {
        orderId: "ORD-100801",
        createdAt: "2026/12/01 14:20:00",
        buyerName: "王小明",
        buyerEmail: "ming@example.com",
        buyerAddress: "台中市霧峰區柳豐路 500 號",
        paymentMethod: "信用卡",
        carrierType: "手機條碼載具",
        carrierNumber: "/ABC1234",
        budget: 5000,
        overBudget: false,
        subtotal: 2490,
        discount: 200,
        promoLabel: "折扣碼 SMART200（折 NT$ 200）",
        shippingFee: 120,
        total: 2410,
        status: "已完成",
        items: [
          { productId: "TECH-003", name: "無線機械式鍵盤", price: 2490, qty: 1, subtotal: 2490 }
        ]
      },
      {
        orderId: "ORD-100802",
        createdAt: "2026/12/05 19:05:00",
        buyerName: "陳雅婷",
        buyerEmail: "0912-345-678",
        buyerAddress: "台中市南區興大路 145 號",
        paymentMethod: "LINE Pay",
        carrierType: "無載具／紙本發票",
        carrierNumber: "",
        budget: 4000,
        overBudget: false,
        subtotal: 3280,
        discount: 0,
        promoLabel: "無",
        shippingFee: 0,
        total: 3280,
        status: "待處理",
        items: [
          { productId: "KIT-001", name: "數位觸控氣炸鍋 5.5L", price: 3280, qty: 1, subtotal: 3280 }
        ]
      }
    ]
  };
}

let state = loadState();
let lastNotifiedOverAmount = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      merchantPromo: {
        ...def.merchantPromo,
        ...(parsed.merchantPromo || {})
      },
      products: Array.isArray(parsed.products) ? parsed.products : def.products,
      relations: Array.isArray(parsed.relations) ? parsed.relations : def.relations,
      orders: Array.isArray(parsed.orders) ? parsed.orders : def.orders,
      cart: Array.isArray(parsed.cart) ? parsed.cart : def.cart,
      historyIds: Array.isArray(parsed.historyIds) ? parsed.historyIds : def.historyIds
    };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatPrice(num) {
  return `NT$ ${Number(num || 0).toLocaleString("zh-TW")}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getProductById(id) {
  return state.products.find(p => p.id === id) || null;
}

function getActiveProducts() {
  return state.products.filter(p => p.active);
}

function recordHistory(productId) {
  const prod = getProductById(productId);
  if (!prod) return;
  state.historyIds = [productId, ...state.historyIds.filter(id => id !== productId)].slice(0, 8);
}

function showFeedback(elementId, message, isOk) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = message;
  el.className = `feedback ${isOk ? "ok" : "err"}`;
}

// ==================== 離散數學推薦引擎 ====================
function getDirectWeight(uId, vId) {
  const rel = state.relations.find(r => r.source === uId && r.target === vId);
  return rel ? Number(rel.weight) || 0 : 0;
}

function getTwoStepPaths(uId, vId) {
  if (uId === vId) return [];
  const paths = [];
  for (const rel1 of state.relations) {
    if (rel1.source !== uId) continue;
    const midId = rel1.target;
    if (midId === vId) continue;
    const rel2 = state.relations.find(r => r.source === midId && r.target === vId);
    if (rel2 && Number(rel1.weight) > 0 && Number(rel2.weight) > 0) {
      const midProd = getProductById(midId);
      const twoStepScore = Math.round(((Number(rel1.weight) + Number(rel2.weight)) / 2) * 0.45);
      paths.push({
        midId,
        midName: midProd ? midProd.name : midId,
        w1: Number(rel1.weight),
        w2: Number(rel2.weight),
        score: twoStepScore
      });
    }
  }
  return paths;
}

function getCommonTags(prodA, prodB) {
  const setA = new Set(prodA.tags || []);
  const setB = new Set(prodB.tags || []);
  const common = [];
  for (const t of setA) {
    if (setB.has(t)) common.push(t);
  }
  return common;
}

function computeRecommendations() {
  const activeProducts = getActiveProducts();
  const excludedIds = new Set();
  let basisIds = [];

  if (state.recMode === "cart") {
    for (const c of state.cart) {
      const p = getProductById(c.productId);
      if (p && p.active) {
        basisIds.push(p.id);
        excludedIds.add(p.id);
      }
    }
  } else {
    const selected = getProductById(state.selectedProductId);
    if (selected && selected.active) {
      basisIds.push(selected.id);
      excludedIds.add(selected.id);
    }
  }

  const historyBasisIds = [];
  if (state.includeHistoryInRec) {
    for (const hId of state.historyIds) {
      const p = getProductById(hId);
      if (p && p.active && !basisIds.includes(p.id) && !excludedIds.has(p.id)) {
        historyBasisIds.push(p.id);
      }
    }
  }

  const results = [];

  for (const cand of activeProducts) {
    if (excludedIds.has(cand.id)) continue;

    let totalScore = 0;
    const reasons = [];

    for (const bId of basisIds) {
      const basisProd = getProductById(bId);
      if (!basisProd) continue;

      const directW = getDirectWeight(bId, cand.id);
      if (directW > 0) {
        totalScore += directW;
        reasons.push(`直接關聯 ${basisProd.name} → ${cand.name}（+${directW}）`);
      }

      const paths = getTwoStepPaths(bId, cand.id);
      for (const pt of paths) {
        totalScore += pt.score;
        reasons.push(`兩步路徑 R²：${basisProd.name} → ${pt.midName} → ${cand.name}（+${pt.score}）`);
      }

      const commonTags = getCommonTags(basisProd, cand);
      if (commonTags.length > 0) {
        const tagBonus = commonTags.length * 12;
        totalScore += tagBonus;
        reasons.push(`標籤交集 {${commonTags.join(", ")}}（+${tagBonus}）`);
      }
    }

    for (const hId of historyBasisIds.slice(0, 3)) {
      const hProd = getProductById(hId);
      if (!hProd) continue;
      const hDirect = getDirectWeight(hId, cand.id);
      const hTags = getCommonTags(hProd, cand);
      const hBonus = Math.round(hDirect * 0.35) + hTags.length * 6;
      if (hBonus > 0) {
        totalScore += hBonus;
        reasons.push(`歷史瀏覽「${hProd.name}」關聯參考（+${hBonus}）`);
      }
    }

    if (totalScore > 0) {
      results.push({
        product: cand,
        score: totalScore,
        reasons
      });
    }
  }

  results.sort((a, b) => b.score - a.score || b.product.stock - a.product.stock);
  return { results, basisIds };
}

// ==================== 預算、商家折扣與購物車 ====================
function computeCartPricing() {
  let itemCount = 0;
  let subtotal = 0;

  for (const entry of state.cart) {
    const prod = getProductById(entry.productId);
    if (!prod || !prod.active) continue;
    itemCount += entry.qty;
    subtotal += prod.price * entry.qty;
  }

  let codeDiscount = 0;
  const labels = [];
  const code = state.appliedPromo.trim().toUpperCase();
  const mp = state.merchantPromo || {};
  const merchantCustomCode = (mp.customCode || "").trim().toUpperCase();
  const merchantCustomCodeAmt = Math.max(0, Number(mp.customCodeAmount) || 0);

  if (subtotal > 0) {
    if (code === "SMART200") {
      codeDiscount = Math.min(subtotal, 200);
      labels.push(`折扣碼 SMART200（折 ${formatPrice(codeDiscount)}）`);
    } else if (code === "CAMP10") {
      codeDiscount = Math.round(subtotal * 0.1);
      labels.push(`折扣碼 CAMP10（折 ${formatPrice(codeDiscount)}）`);
    } else if (mp.enabled && merchantCustomCode && code === merchantCustomCode && merchantCustomCodeAmt > 0) {
      codeDiscount = Math.min(subtotal, merchantCustomCodeAmt);
      labels.push(`商家折扣碼 ${merchantCustomCode}（折 ${formatPrice(codeDiscount)}）`);
    }
  }

  const afterCode = Math.max(0, subtotal - codeDiscount);
  let merchantPctDiscount = 0;
  let merchantAmtDiscount = 0;

  if (mp.enabled && subtotal > 0) {
    const pct = Math.min(90, Math.max(0, Number(mp.discountPercent) || 0));
    if (pct > 0) {
      merchantPctDiscount = Math.round(afterCode * (pct / 100));
      labels.push(`商家優惠 ${pct}%（折 ${formatPrice(merchantPctDiscount)}）`);
    }

    const afterPct = Math.max(0, afterCode - merchantPctDiscount);
    const amt = Math.max(0, Number(mp.discountAmount) || 0);
    if (amt > 0) {
      merchantAmtDiscount = Math.min(afterPct, amt);
      labels.push(`商家折抵 ${formatPrice(merchantAmtDiscount)}`);
    }
  }

  const discount = codeDiscount + merchantPctDiscount + merchantAmtDiscount;
  const promoLabel = labels.length > 0 ? labels.join("、") : "無";

  const afterDiscount = Math.max(0, subtotal - discount);
  const freeShippingByCode = code === "FREESHIP";
  const freeShippingByThreshold = afterDiscount >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = itemCount === 0 || freeShippingByCode || freeShippingByThreshold ? 0 : BASE_SHIPPING_FEE;
  const finalTotal = afterDiscount + shippingFee;

  return {
    itemCount,
    subtotal,
    discount,
    promoLabel,
    shippingFee,
    freeShippingByCode,
    finalTotal
  };
}

function openOverBudgetModal(finalTotal, budget, allowConfirmOrder) {
  const modal = document.getElementById("overBudgetModal");
  const body = document.getElementById("overBudgetModalBody");
  const btnConfirm = document.getElementById("btnModalConfirmOrder");
  if (!modal || !body) return;

  const overBy = finalTotal - budget;
  body.innerHTML = `
    <p>目前結帳金額為 <strong>${formatPrice(finalTotal)}</strong>，已超過設定預算 <strong>${formatPrice(budget)}</strong> 共 <strong class="over-budget">${formatPrice(overBy)}</strong>。</p>
    <p class="muted">請確認是否要返回調整購物車，或仍要送出此筆訂單？</p>
  `;

  if (btnConfirm) {
    btnConfirm.hidden = !allowConfirmOrder;
  }
  modal.hidden = false;
}

function closeOverBudgetModal() {
  const modal = document.getElementById("overBudgetModal");
  if (modal) modal.hidden = true;
}

function checkOverBudgetNotice(finalTotal) {
  const budget = Math.max(0, Number(state.budget) || 0);
  if (finalTotal <= budget || state.cart.length === 0) {
    lastNotifiedOverAmount = 0;
    return;
  }
  if (finalTotal !== lastNotifiedOverAmount) {
    lastNotifiedOverAmount = finalTotal;
    openOverBudgetModal(finalTotal, budget, false);
  }
}

function addToCart(productId, qtyToAdd = 1) {
  const prod = getProductById(productId);
  if (!prod || !prod.active) {
    showFeedback("checkoutFeedback", "此商品目前已下架或不存在。", false);
    return;
  }
  if (prod.stock <= 0) {
    showFeedback("checkoutFeedback", `「${prod.name}」目前庫存為 0，無法加入購物車。`, false);
    return;
  }

  const existing = state.cart.find(c => c.productId === productId);
  const currentQty = existing ? existing.qty : 0;
  const targetQty = Math.min(prod.stock, currentQty + qtyToAdd);

  if (targetQty <= currentQty) {
    showFeedback("checkoutFeedback", `「${prod.name}」已達目前可用庫存上限（${prod.stock}）。`, false);
    return;
  }

  if (existing) {
    existing.qty = targetQty;
  } else {
    state.cart.push({ productId, qty: targetQty });
  }

  saveState();
  renderAll();
  const pricing = computeCartPricing();
  checkOverBudgetNotice(pricing.finalTotal);
}

function updateCartQty(productId, delta) {
  const idx = state.cart.findIndex(c => c.productId === productId);
  if (idx === -1) return;
  const prod = getProductById(productId);
  const nextQty = state.cart[idx].qty + delta;

  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else if (prod && nextQty > prod.stock) {
    showFeedback("checkoutFeedback", `「${prod.name}」庫存僅剩 ${prod.stock} 件。`, false);
    return;
  } else {
    state.cart[idx].qty = nextQty;
  }

  saveState();
  renderAll();
  checkOverBudgetNotice(computeCartPricing().finalTotal);
}

// ==================== 結帳、訂單與庫存一致性 ====================
function submitOrderNow() {
  const pricing = computeCartPricing();
  const budget = Math.max(0, Number(state.budget) || 0);

  if (state.cart.length === 0) {
    showFeedback("checkoutFeedback", "購物車內沒有商品，請先加入商品再結帳。", false);
    return;
  }

  const buyerName = document.getElementById("buyerName").value.trim();
  const buyerEmail = document.getElementById("buyerEmail").value.trim();
  const buyerAddress = document.getElementById("buyerAddress").value.trim();
  const paymentMethod = document.getElementById("paymentMethod")?.value || "信用卡";
  const carrierType = document.getElementById("carrierType")?.value || "無載具／紙本發票";
  const carrierNumber = (document.getElementById("carrierNumber")?.value || "").trim();

  if (!buyerName || !buyerEmail || !buyerAddress) {
    showFeedback("checkoutFeedback", "請完整填寫收件人姓名、聯絡資訊與配送地址。", false);
    return;
  }

  const items = [];
  for (const entry of state.cart) {
    const prod = getProductById(entry.productId);
    if (!prod || !prod.active) {
      showFeedback("checkoutFeedback", `商品「${prod ? prod.name : entry.productId}」目前已下架，請移除後再結帳。`, false);
      return;
    }
    if (entry.qty > prod.stock) {
      showFeedback("checkoutFeedback", `商品「${prod.name}」庫存不足，請調整數量。`, false);
      return;
    }
    items.push({
      productId: prod.id,
      name: prod.name,
      price: prod.price,
      qty: entry.qty,
      subtotal: prod.price * entry.qty
    });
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
    paymentMethod,
    carrierType,
    carrierNumber,
    budget: state.budget,
    overBudget: pricing.finalTotal > budget,
    subtotal: pricing.subtotal,
    discount: pricing.discount,
    promoLabel: pricing.promoLabel,
    shippingFee: pricing.shippingFee,
    total: pricing.finalTotal,
    status: "待處理",
    items
  };

  lastNotifiedOverAmount = 0;
  state.orders.unshift(order);
  state.cart = [];
  state.clientOrderQuery = order.orderId;
  state.showAllClientOrders = false;
  const lookupInput = document.getElementById("orderLookupInput");
  if (lookupInput) lookupInput.value = order.orderId;

  saveState();
  document.getElementById("checkoutForm").reset();
  if (document.getElementById("paymentMethod")) {
    document.getElementById("paymentMethod").value = state.paymentMethod;
  }
  if (document.getElementById("carrierType")) {
    document.getElementById("carrierType").value = state.carrierType;
  }
  renderAll();
  showFeedback("checkoutFeedback", `🎉 訂單 ${order.orderId} 已送出！可在下方「4. 客人訂單狀態查詢」追蹤進度。`, true);
}

function handleCheckout(e) {
  e.preventDefault();
  const pricing = computeCartPricing();
  const budget = Math.max(0, Number(state.budget) || 0);

  if (pricing.finalTotal > budget) {
    openOverBudgetModal(pricing.finalTotal, budget, true);
    return;
  }

  submitOrderNow();
}

function cancelOrderAndRestock(orderId) {
  const ord = state.orders.find(o => o.orderId === orderId);
  if (!ord) return;
  if (ord.status !== "待處理") {
    alert(`訂單 ${orderId} 目前狀態為「${ord.status}」，僅「待處理」訂單可取消並補回庫存。`);
    return;
  }

  for (const it of ord.items || []) {
    const prod = getProductById(it.productId);
    if (prod) {
      prod.stock += Number(it.qty) || 0;
    }
  }

  ord.status = "已取消";
  saveState();
  renderAll();
}

function updateOrderStatus(orderId, nextStatus) {
  const ord = state.orders.find(o => o.orderId === orderId);
  if (!ord) return;

  if (ord.status !== "已取消" && nextStatus === "已取消") {
    for (const it of ord.items || []) {
      const prod = getProductById(it.productId);
      if (prod) prod.stock += Number(it.qty) || 0;
    }
  }

  ord.status = nextStatus;
  saveState();
  renderAll();
}

function openReceiptModal(orderId) {
  const ord = state.orders.find(o => o.orderId === orderId);
  const modal = document.getElementById("receiptModal");
  const body = document.getElementById("receiptModalBody");
  if (!ord || !modal || !body) return;

  const itemRows = (ord.items || [])
    .map(
      it => `
      <tr>
        <td>${escapeHtml(it.name)}（${escapeHtml(it.productId)}）</td>
        <td style="text-align:right;">${formatPrice(it.price)}</td>
        <td style="text-align:right;">${it.qty}</td>
        <td style="text-align:right;">${formatPrice(it.subtotal)}</td>
      </tr>`
    )
    .join("");

  body.innerHTML = `
    <div style="margin-bottom:10px;">
      <strong>訂單編號：</strong>${escapeHtml(ord.orderId)} 
      <strong>狀態：</strong>${escapeHtml(ord.status)}
    </div>
    <div class="muted">建立時間：${escapeHtml(ord.createdAt)}</div>
    <div class="muted">收件人：${escapeHtml(ord.buyerName)}（${escapeHtml(ord.buyerEmail)}）</div>
    <div class="muted">配送地址：${escapeHtml(ord.buyerAddress)}</div>
    <div class="muted">付款管道：${escapeHtml(ord.paymentMethod || "信用卡")}</div>
    <div class="muted" style="margin-bottom:10px;">發票載具：${escapeHtml(ord.carrierType || "無載具／紙本發票")}${ord.carrierNumber ? `（${escapeHtml(ord.carrierNumber)}）` : ""}</div>
    <table class="data-table" style="margin-bottom:12px;">
      <thead>
        <tr>
          <th>商品</th>
          <th style="text-align:right;">單價</th>
          <th style="text-align:right;">數量</th>
          <th style="text-align:right;">小計</th>
        </tr>
      </thead>
      <tbody>${itemRows}</tbody>
    </table>
    <div class="summary-row"><span>商品小計</span><span>${formatPrice(ord.subtotal)}</span></div>
    <div class="summary-row"><span>折扣優惠（${escapeHtml(ord.promoLabel || "無")}）</span><span>-${formatPrice(ord.discount)}</span></div>
    <div class="summary-row"><span>運費</span><span>${ord.shippingFee === 0 ? "免運（NT$ 0）" : formatPrice(ord.shippingFee)}</span></div>
    <div class="summary-row" style="font-weight:800;font-size:1rem;border-top:1px solid var(--border);padding-top:6px;">
      <span>實付金額</span><span>${formatPrice(ord.total)}</span>
    </div>
  `;

  modal.hidden = false;
}

function closeReceiptModal() {
  const modal = document.getElementById("receiptModal");
  if (modal) modal.hidden = true;
}

// ==================== 畫面渲染 ====================
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const q = state.searchQuery.trim().toLowerCase();
  const filtered = getActiveProducts().filter(p => {
    const matchCat = state.categoryFilter === "ALL" || p.category === state.categoryFilter;
    const tagText = (p.tags || []).join(" ").toLowerCase();
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      tagText.includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">找不到符合條件的上架商品。</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(p => {
      const isSelected = p.id === state.selectedProductId;
      const tagsHtml = (p.tags || []).map(t => `<span class="tag">#${escapeHtml(t)}</span>`).join("");
      return `
        <article class="product-card ${isSelected ? "selected" : ""}">
          <div>
            <span class="cat-pill">${escapeHtml(p.category)}</span>
            <h3 class="product-title">${escapeHtml(p.name)}</h3>
            <div class="product-meta">編號：${escapeHtml(p.id)}｜庫存：${p.stock}</div>
            <div class="product-price">${formatPrice(p.price)}</div>
            <div class="tags">${tagsHtml}</div>
          </div>
          <div class="card-actions">
            <button class="btn-ghost btn-sm" type="button" data-select-product="${escapeHtml(p.id)}">看推薦</button>
            <button class="btn-sm" type="button" data-add-cart="${escapeHtml(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>加入購物車</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRecommendations() {
  const listEl = document.getElementById("recommendList");
  const bannerEl = document.getElementById("recBasisBanner");
  if (!listEl || !bannerEl) return;

  const { results, basisIds } = computeRecommendations();

  if (state.recMode === "cart") {
    const names = basisIds.map(id => getProductById(id)?.name).filter(Boolean);
    bannerEl.innerHTML =
      names.length > 0
        ? `目前依據購物車商品合併推薦：<strong>${names.map(escapeHtml).join("、")}</strong>${state.includeHistoryInRec ? "（含歷史瀏覽參考）" : ""}`
        : `購物車目前沒有上架商品；可切換為「依選定單一商品推薦」或先加入商品至購物車。`;
  } else {
    const sel = getProductById(state.selectedProductId);
    bannerEl.innerHTML = sel
      ? `目前基準商品：<strong>${escapeHtml(sel.name)}</strong>（${escapeHtml(sel.id)}）${state.includeHistoryInRec ? "，並納入歷史瀏覽集合參考" : ""}`
      : `請先點選任一商品查看推薦。`;
  }

  if (results.length === 0) {
    listEl.innerHTML = `<p class="muted">目前沒有符合的關聯推薦商品，可至「店端管理後台」新增關聯分數或調整商品標籤。</p>`;
    return;
  }

  listEl.innerHTML = results
    .slice(0, 8)
    .map(item => {
      const p = item.product;
      return `
        <div class="rec-item">
          <div style="flex:1;min-width:220px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong>${escapeHtml(p.name)}</strong>
              <span class="cat-pill" style="margin:0;">${escapeHtml(p.category)}</span>
              <span class="rec-score">總分 ${item.score}</span>
            </div>
            <div class="product-meta" style="margin-top:4px;">${formatPrice(p.price)}｜庫存：${p.stock}</div>
            <div class="muted" style="margin-top:4px;">推薦依據：${item.reasons.map(escapeHtml).join("；")}</div>
          </div>
          <button class="btn-sm" type="button" data-add-cart="${escapeHtml(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>加入購物車</button>
        </div>
      `;
    })
    .join("");
}

function renderHistory() {
  const el = document.getElementById("historyList");
  const cb = document.getElementById("includeHistoryInRec");
  if (cb) cb.checked = Boolean(state.includeHistoryInRec);
  if (!el) return;

  if (!state.historyIds.length) {
    el.innerHTML = `<span class="muted">尚無歷史瀏覽紀錄。</span>`;
    return;
  }

  el.innerHTML = state.historyIds
    .map(id => {
      const p = getProductById(id);
      if (!p) return "";
      const active = id === state.selectedProductId;
      return `
        <button class="history-chip ${active ? "active" : ""}" type="button" data-history-product="${escapeHtml(p.id)}">
          <span>${escapeHtml(p.name)}</span>
          <span class="muted">${formatPrice(p.price)}</span>
        </button>
      `;
    })
    .join("");
}

function renderCart() {
  const budgetInput = document.getElementById("budgetInput");
  if (budgetInput && document.activeElement !== budgetInput) {
    budgetInput.value = state.budget;
  }

  const promoInput = document.getElementById("promoInput");
  if (promoInput && document.activeElement !== promoInput) {
    promoInput.value = state.promoCode;
  }

  const paymentSelect = document.getElementById("paymentMethod");
  if (paymentSelect && document.activeElement !== paymentSelect && state.paymentMethod) {
    paymentSelect.value = state.paymentMethod;
  }

  const carrierTypeSelect = document.getElementById("carrierType");
  if (carrierTypeSelect && document.activeElement !== carrierTypeSelect && state.carrierType) {
    carrierTypeSelect.value = state.carrierType;
  }

  const carrierNumInput = document.getElementById("carrierNumber");
  if (carrierNumInput && document.activeElement !== carrierNumInput) {
    carrierNumInput.value = state.carrierNumber;
  }

  const pricing = computeCartPricing();
  const budget = Math.max(0, Number(state.budget) || 0);
  const diff = budget - pricing.finalTotal;
  const isOver = pricing.finalTotal > budget;

  const summaryEl = document.getElementById("budgetSummary");
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="summary-row"><span>商品小計（${pricing.itemCount} 件）</span><strong>${formatPrice(pricing.subtotal)}</strong></div>
      <div class="summary-row"><span>折扣優惠（${escapeHtml(pricing.promoLabel)}）</span><strong>-${formatPrice(pricing.discount)}</strong></div>
      <div class="summary-row"><span>運費${pricing.freeShippingByCode ? "（折扣碼免運）" : "（滿 NT$ 3,000 免運）"}</span><strong>${pricing.shippingFee === 0 ? "免運（NT$ 0）" : formatPrice(pricing.shippingFee)}</strong></div>
      <div class="summary-row" style="border-top:1px solid var(--border);padding-top:6px;margin-top:6px;">
        <span>結帳總金額</span><strong>${formatPrice(pricing.finalTotal)}</strong>
      </div>
      <div class="summary-row">
        <span>預算差額（預算 ${formatPrice(budget)}）</span>
        <span class="${isOver ? "over-budget" : "within-budget"}">
          ${isOver ? `超出 ${formatPrice(Math.abs(diff))}` : `剩餘 ${formatPrice(diff)}`}
        </span>
      </div>
    `;
  }

  const cartEl = document.getElementById("cartItems");
  if (!cartEl) return;

  if (state.cart.length === 0) {
    cartEl.innerHTML = `<p class="muted">購物車目前是空的，請從左側加入商品。</p>`;
    return;
  }

  cartEl.innerHTML = state.cart
    .map(entry => {
      const p = getProductById(entry.productId);
      if (!p) return "";
      return `
        <div class="cart-item">
          <div>
            <div><strong>${escapeHtml(p.name)}</strong></div>
            <div class="product-meta">${formatPrice(p.price)} × ${entry.qty} = <strong>${formatPrice(p.price * entry.qty)}</strong></div>
          </div>
          <div class="qty-controls">
            <button type="button" data-cart-delta="${escapeHtml(p.id)}" data-delta="-1" aria-label="減少數量">−</button>
            <span>${entry.qty}</span>
            <button type="button" data-cart-delta="${escapeHtml(p.id)}" data-delta="1" aria-label="增加數量">＋</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderOrderProgress(status) {
  if (status === "已取消") {
    return `
      <div class="progress-steps">
        <div class="step-box cancelled" style="grid-column: span 4;">✕ 訂單已取消（庫存已自動回補）</div>
      </div>
    `;
  }
  const currentIdx = Math.max(0, ORDER_STAGES.indexOf(status));
  return `
    <div class="progress-steps">
      ${ORDER_STAGES.map((st, idx) => {
        let cls = "step-box";
        if (idx < currentIdx) cls += " done";
        else if (idx === currentIdx) cls += " current";
        return `<div class="${cls}">${idx + 1}. ${escapeHtml(st)}</div>`;
      }).join("")}
    </div>
  `;
}

function renderClientOrders() {
  const container = document.getElementById("clientOrderLookupResult");
  if (!container) return;

  const q = state.clientOrderQuery.trim().toLowerCase();
  const list = state.orders.filter(ord => {
    if (state.showAllClientOrders && !q) return true;
    if (!q) return true;
    return (
      ord.orderId.toLowerCase().includes(q) ||
      ord.buyerName.toLowerCase().includes(q) ||
      ord.buyerEmail.toLowerCase().includes(q)
    );
  });

  if (list.length === 0) {
    container.innerHTML = `<p class="muted">查無符合的訂單紀錄，請確認訂單編號或按「顯示全部紀錄」。</p>`;
    return;
  }

  container.innerHTML = list
    .map(ord => {
      const canCancel = ord.status === "待處理";
      const itemsText = (ord.items || []).map(it => `${escapeHtml(it.name)} × ${it.qty}`).join("、");
      return `
        <div class="order-card">
          <div class="order-head">
            <div>
              <strong>訂單 ${escapeHtml(ord.orderId)}</strong>
              <span class="status-pill ${ord.status === "已取消" ? "status-inactive" : "status-active"}" style="margin-left:6px;">${escapeHtml(ord.status)}</span>
            </div>
            <strong>${formatPrice(ord.total)}</strong>
          </div>
          <div class="product-meta">時間：${escapeHtml(ord.createdAt)}｜收件人：${escapeHtml(ord.buyerName)}（${escapeHtml(ord.buyerEmail)}）</div>
          <div class="product-meta">付款：${escapeHtml(ord.paymentMethod || "信用卡")}｜載具：${escapeHtml(ord.carrierType || "無載具／紙本發票")}${ord.carrierNumber ? `（${escapeHtml(ord.carrierNumber)}）` : ""}</div>
          <div class="product-meta" style="margin-top:4px;">商品：${itemsText}</div>
          ${renderOrderProgress(ord.status)}
          <div class="order-actions">
            <button class="btn-ghost btn-sm" type="button" data-open-receipt="${escapeHtml(ord.orderId)}">檢視／列印收據</button>
            ${
              canCancel
                ? `<button class="btn-danger btn-sm" type="button" data-cancel-order="${escapeHtml(ord.orderId)}">取消訂單</button>`
                : ""
            }
          </div>
        </div>
      `;
    })
    .join("");
}

// ==================== 店端後台渲染 ====================
function renderMerchantStats() {
  const el = document.getElementById("merchantStats");
  if (!el) return;

  const totalProducts = state.products.length;
  const activeCount = getActiveProducts().length;
  const edgeCount = state.relations.filter(r => Number(r.weight) > 0).length;
  const validOrders = state.orders.filter(o => o.status !== "已取消");
  const revenue = validOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const pendingCount = state.orders.filter(o => o.status === "待處理").length;
  const cancelledCount = state.orders.filter(o => o.status === "已取消").length;

  el.innerHTML = `
    <div class="stat-card"><div class="stat-label">商品總數（上架）</div><div class="stat-value">${totalProducts}（${activeCount}）</div></div>
    <div class="stat-card"><div class="stat-label">有向關聯邊數</div><div class="stat-value">${edgeCount}</div></div>
    <div class="stat-card"><div class="stat-label">有效訂單營收</div><div class="stat-value">${formatPrice(revenue)}</div></div>
    <div class="stat-card"><div class="stat-label">待處理訂單</div><div class="stat-value">${pendingCount}</div></div>
    <div class="stat-card"><div class="stat-label">已取消訂單</div><div class="stat-value">${cancelledCount}</div></div>
  `;
}

function renderMerchantPromoForm() {
  const mp = state.merchantPromo || {};
  const enabledEl = document.getElementById("merchantPromoEnabled");
  const amtEl = document.getElementById("merchantDiscountAmt");
  const pctEl = document.getElementById("merchantDiscountPct");
  const codeEl = document.getElementById("merchantPromoCode");
  const codeAmtEl = document.getElementById("merchantPromoCodeAmt");

  if (enabledEl && document.activeElement !== enabledEl) enabledEl.checked = Boolean(mp.enabled);
  if (amtEl && document.activeElement !== amtEl) amtEl.value = Number(mp.discountAmount) || 0;
  if (pctEl && document.activeElement !== pctEl) pctEl.value = Number(mp.discountPercent) || 0;
  if (codeEl && document.activeElement !== codeEl) codeEl.value = mp.customCode || "";
  if (codeAmtEl && document.activeElement !== codeAmtEl) codeAmtEl.value = Number(mp.customCodeAmount) || 0;
}

function renderRelationSelectsAndList() {
  const srcSel = document.getElementById("relSourceSelect");
  const tgtSel = document.getElementById("relTargetSelect");
  const listEl = document.getElementById("relationList");
  if (!srcSel || !tgtSel || !listEl) return;

  const prevSrc = srcSel.value;
  const prevTgt = tgtSel.value;

  const optionsHtml = state.products
    .map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.id)} - ${escapeHtml(p.name)}${p.active ? "" : "（已下架）"}</option>`)
    .join("");

  srcSel.innerHTML = optionsHtml;
  tgtSel.innerHTML = optionsHtml;

  if (prevSrc && state.products.some(p => p.id === prevSrc)) srcSel.value = prevSrc;
  if (prevTgt && state.products.some(p => p.id === prevTgt)) {
    tgtSel.value = prevTgt;
  } else if (state.products.length > 1) {
    tgtSel.value = state.products[1].id;
  }

  const activeEdges = state.relations.filter(r => Number(r.weight) > 0);
  if (activeEdges.length === 0) {
    listEl.innerHTML = `<p class="muted">目前尚無有向關聯邊。</p>`;
    return;
  }

  listEl.innerHTML = activeEdges
    .map(r => {
      const s = getProductById(r.source);
      const t = getProductById(r.target);
      return `
        <div class="relation-item">
          <span><strong>${escapeHtml(s ? s.name : r.source)}</strong> → <strong>${escapeHtml(t ? t.name : r.target)}</strong></span>
          <span class="rec-score">權重 ${Number(r.weight)}</span>
        </div>
      `;
    })
    .join("");
}

function renderMerchantProductsTable() {
  const tbody = document.getElementById("merchantProductTableBody");
  if (!tbody) return;

  tbody.innerHTML = state.products
    .map(p => {
      const tagsStr = (p.tags || []).join(", ");
      return `
        <tr data-row-id="${escapeHtml(p.id)}">
          <td><strong>${escapeHtml(p.id)}</strong></td>
          <td>${escapeHtml(p.name)}</td>
          <td>${escapeHtml(p.category)}</td>
          <td><input class="inline-edit-input edit-price" type="number" min="1" value="${p.price}" /></td>
          <td>
            <div style="display:flex;align-items:center;gap:4px;">
              <input class="inline-edit-input edit-stock" type="number" min="0" value="${p.stock}" style="width:68px;" />
              <button class="btn-ghost btn-sm" type="button" data-restock-10="${escapeHtml(p.id)}">+10</button>
            </div>
          </td>
          <td><input class="inline-tags-input edit-tags" type="text" value="${escapeHtml(tagsStr)}" /></td>
          <td>
            <span class="status-pill ${p.active ? "status-active" : "status-inactive"}">
              ${p.active ? "上架中" : "已下架"}
            </span>
          </td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn-sm" type="button" data-save-product="${escapeHtml(p.id)}">儲存修改</button>
              <button class="btn-ghost btn-sm" type="button" data-toggle-active="${escapeHtml(p.id)}">
                ${p.active ? "下架" : "上架"}
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderRelationGraph() {
  const svg = document.getElementById("relationGraphSvg");
  const infoBar = document.getElementById("graphInfoBar");
  const catSel = document.getElementById("graphCategoryFilter");
  if (!svg || !infoBar) return;

  if (catSel && catSel.value !== state.graphCategoryFilter) {
    catSel.value = state.graphCategoryFilter;
  }

  const visibleProducts = state.products.filter(
    p => state.graphCategoryFilter === "ALL" || p.category === state.graphCategoryFilter
  );
  const visibleIds = new Set(visibleProducts.map(p => p.id));

  const edges = state.relations.filter(
    r => Number(r.weight) > 0 && visibleIds.has(r.source) && visibleIds.has(r.target)
  );

  const selectedNode = state.selectedGraphNodeId ? getProductById(state.selectedGraphNodeId) : null;
  if (selectedNode) {
    const outEdges = edges.filter(e => e.source === selectedNode.id);
    const inEdges = edges.filter(e => e.target === selectedNode.id);
    infoBar.innerHTML = `已選取節點：<strong>${escapeHtml(selectedNode.name)}</strong>（${escapeHtml(selectedNode.id)}）｜出發關聯邊 <strong>${outEdges.length}</strong> 條、連入關聯邊 <strong>${inEdges.length}</strong> 條`;
  } else {
    infoBar.innerHTML = `顯示 <strong>${visibleProducts.length}</strong> 個商品節點與 <strong>${edges.length}</strong> 條有向關聯邊（點擊節點可凸顯連線）。`;
  }

  const width = 960;
  const height = 440;
  const cx = width / 2;
  const cy = height / 2;
  const rx = Math.max(150, Math.min(390, visibleProducts.length * 24));
  const ry = Math.max(115, Math.min(165, visibleProducts.length * 11));

  const posMap = new Map();
  visibleProducts.forEach((p, idx) => {
    const angle = (2 * Math.PI * idx) / Math.max(1, visibleProducts.length) - Math.PI / 2;
    posMap.set(p.id, {
      x: cx + rx * Math.cos(angle),
      y: cy + ry * Math.sin(angle)
    });
  });

  const defsHtml = `
    <defs>
      <marker id="arrowNormal" markerWidth="10" markerHeight="10" refX="22" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
      </marker>
      <marker id="arrowHighlight" markerWidth="10" markerHeight="10" refX="22" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#2563eb" />
      </marker>
    </defs>
  `;

  const edgesHtml = edges
    .map(e => {
      const p1 = posMap.get(e.source);
      const p2 = posMap.get(e.target);
      if (!p1 || !p2) return "";
      const isRelatedToSelected =
        state.selectedGraphNodeId &&
        (e.source === state.selectedGraphNodeId || e.target === state.selectedGraphNodeId);
      const strokeColor = isRelatedToSelected ? "#2563eb" : "#94a3b8";
      const strokeWidth = isRelatedToSelected ? 2.6 : 1.5;
      const opacity = state.selectedGraphNodeId && !isRelatedToSelected ? 0.22 : 0.9;
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2 - 6;

      return `
        <g opacity="${opacity}">
          <line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}"
                stroke="${strokeColor}" stroke-width="${strokeWidth}"
                marker-end="url(#${isRelatedToSelected ? "arrowHighlight" : "arrowNormal"})" />
          <text x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="middle"
                font-size="11" font-weight="700" fill="${isRelatedToSelected ? "#1d4ed8" : "#475569"}">${Number(e.weight)}</text>
        </g>
      `;
    })
    .join("");

  const nodesHtml = visibleProducts
    .map(p => {
      const pos = posMap.get(p.id);
      const isSelected = p.id === state.selectedGraphNodeId;
      const isNeighbor =
        state.selectedGraphNodeId &&
        edges.some(
          e =>
            (e.source === state.selectedGraphNodeId && e.target === p.id) ||
            (e.target === state.selectedGraphNodeId && e.source === p.id)
        );
      const dimmed = state.selectedGraphNodeId && !isSelected && !isNeighbor;
      const fill = isSelected ? "#2563eb" : isNeighbor ? "#0ea5e9" : "#ffffff";
      const textFill = isSelected ? "#ffffff" : "#1e293b";
      const shortName = p.name.length > 8 ? `${p.name.slice(0, 8)}…` : p.name;

      return `
        <g transform="translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})"
           opacity="${dimmed ? 0.35 : 1}" style="cursor:pointer;" data-graph-node="${escapeHtml(p.id)}">
          <circle r="22" fill="${fill}" stroke="#2563eb" stroke-width="${isSelected ? 3 : 1.8}" />
          <text y="4" text-anchor="middle" font-size="10" font-weight="700" fill="${textFill}">${escapeHtml(p.id.split("-")[0])}</text>
          <text y="36" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">${escapeHtml(shortName)}</text>
        </g>
      `;
    })
    .join("");

  svg.innerHTML = defsHtml + edgesHtml + nodesHtml;
}

function renderMerchantOrders() {
  const el = document.getElementById("merchantOrderList");
  if (!el) return;

  if (!state.orders.length) {
    el.innerHTML = `<p class="muted">目前尚無任何訂單。</p>`;
    return;
  }

  const statuses = ["待處理", "備貨中", "已出貨", "已完成", "已取消"];

  el.innerHTML = state.orders
    .map(ord => {
      const itemsText = (ord.items || []).map(it => `${escapeHtml(it.name)} × ${it.qty}`).join("、");
      const opts = statuses
        .map(st => `<option value="${st}" ${ord.status === st ? "selected" : ""}>${st}</option>`)
        .join("");
      return `
        <div class="order-card">
          <div class="order-head">
            <div>
              <strong>${escapeHtml(ord.orderId)}</strong>｜${escapeHtml(ord.buyerName)}（${escapeHtml(ord.buyerEmail)}）
            </div>
            <strong>${formatPrice(ord.total)}</strong>
          </div>
          <div class="product-meta">時間：${escapeHtml(ord.createdAt)}｜地址：${escapeHtml(ord.buyerAddress)}</div>
          <div class="product-meta">付款：${escapeHtml(ord.paymentMethod || "信用卡")}｜載具：${escapeHtml(ord.carrierType || "無載具／紙本發票")}${ord.carrierNumber ? `（${escapeHtml(ord.carrierNumber)}）` : ""}</div>
          <div class="product-meta" style="margin-top:4px;">明細：${itemsText}</div>
          <div class="order-actions">
            <label style="font-size:0.84rem;font-weight:600;">更新狀態：</label>
            <select data-order-status="${escapeHtml(ord.orderId)}">${opts}</select>
            <button class="btn-ghost btn-sm" type="button" data-open-receipt="${escapeHtml(ord.orderId)}">檢視收據</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderViewSwitch() {
  const isMerchant = state.view === "merchant";
  document.getElementById("clientView")?.classList.toggle("active", !isMerchant);
  document.getElementById("merchantView")?.classList.toggle("active", isMerchant);
  document.getElementById("btnViewClient")?.classList.toggle("active", !isMerchant);
  document.getElementById("btnViewMerchant")?.classList.toggle("active", isMerchant);
}

function renderAll() {
  renderViewSwitch();
  renderProducts();
  renderRecommendations();
  renderHistory();
  renderCart();
  renderClientOrders();
  renderMerchantStats();
  renderMerchantPromoForm();
  renderRelationSelectsAndList();
  renderMerchantProductsTable();
  renderRelationGraph();
  renderMerchantOrders();
}

// ==================== 匯出與匯入 ====================
function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function toCsvCell(val) {
  const str = String(val ?? "");
  return `"${str.replaceAll('"', '""')}"`;
}

function parseCsvLine(line) {
  const result = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      result.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  result.push(cur);
  return result;
}

function exportJson() {
  const payload = {
    products: state.products,
    relations: state.relations,
    orders: state.orders,
    merchantPromo: state.merchantPromo
  };
  downloadFile("smartpick-data.json", JSON.stringify(payload, null, 2), "application/json");
  showFeedback("ioFeedback", "已匯出 smartpick-data.json。", true);
}

function handleImportJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || "{}"));
      if (!Array.isArray(data.products) || !Array.isArray(data.relations) || !Array.isArray(data.orders)) {
        showFeedback("ioFeedback", "JSON 格式不正確，需包含 products、relations、orders 陣列。", false);
        return;
      }
      state.products = data.products;
      state.relations = data.relations;
      state.orders = data.orders;
      if (data.merchantPromo && typeof data.merchantPromo === "object") {
        state.merchantPromo = {
          ...createDefaultState().merchantPromo,
          ...data.merchantPromo
        };
      }
      if (state.products[0]) state.selectedProductId = state.products[0].id;
      saveState();
      renderAll();
      showFeedback("ioFeedback", "成功匯入 JSON 資料。", true);
    } catch {
      showFeedback("ioFeedback", "JSON 檔案解析失敗。", false);
    }
  };
  reader.readAsText(file);
}

function exportProductsCsv() {
  const header = ["id", "name", "category", "price", "stock", "active", "tags"].map(toCsvCell).join(",");
  const rows = state.products.map(p =>
    [p.id, p.name, p.category, p.price, p.stock, p.active, (p.tags || []).join("|")].map(toCsvCell).join(",")
  );
  downloadFile("smartpick-products.csv", `\uFEFF${[header, ...rows].join("\n")}`, "text/csv;charset=utf-8;");
  showFeedback("ioFeedback", "已匯出 smartpick-products.csv。", true);
}

function handleImportProductsCsv(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const lines = String(reader.result || "")
        .replace(/^\uFEFF/, "")
        .split(/\r?\n/)
        .map(l => l.trim())
        .filter(Boolean);
      if (lines.length < 2) {
        showFeedback("ioFeedback", "商品 CSV 內容為空或缺少資料列。", false);
        return;
      }
      const imported = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        if (cols.length < 5) continue;
        const [id, name, category, price, stock, activeRaw, tagsRaw] = cols;
        if (!id || !name) continue;
        imported.push({
          id: id.trim(),
          name: name.trim(),
          category: (category || "居家生活").trim(),
          price: Math.max(1, Number(price) || 1),
          stock: Math.max(0, Number(stock) || 0),
          active: String(activeRaw).toLowerCase() !== "false",
          tags: String(tagsRaw || "")
            .split(/[|,]/)
            .map(t => t.trim())
            .filter(Boolean)
        });
      }
      if (!imported.length) {
        showFeedback("ioFeedback", "未解析到有效的商品資料。", false);
        return;
      }
      state.products = imported;
      state.selectedProductId = imported[0].id;
      saveState();
      renderAll();
      showFeedback("ioFeedback", `已匯入 ${imported.length} 筆商品資料。`, true);
    } catch {
      showFeedback("ioFeedback", "商品 CSV 匯入失敗。", false);
    }
  };
  reader.readAsText(file);
}

function exportOrdersCsv() {
  const header = ["orderId", "createdAt", "buyerName", "buyerEmail", "buyerAddress", "paymentMethod", "carrierType", "carrierNumber", "status", "total", "itemsSummary"]
    .map(toCsvCell)
    .join(",");
  const rows = state.orders.map(o => {
    const summary = (o.items || []).map(it => `${it.name}x${it.qty}`).join(";");
    return [
      o.orderId,
      o.createdAt,
      o.buyerName,
      o.buyerEmail,
      o.buyerAddress,
      o.paymentMethod || "信用卡",
      o.carrierType || "無載具／紙本發票",
      o.carrierNumber || "",
      o.status,
      o.total,
      summary
    ]
      .map(toCsvCell)
      .join(",");
  });
  downloadFile("smartpick-orders.csv", `\uFEFF${[header, ...rows].join("\n")}`, "text/csv;charset=utf-8;");
  showFeedback("ioFeedback", "已匯出 smartpick-orders.csv。", true);
}

function handleImportOrdersCsv(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const lines = String(reader.result || "")
        .replace(/^\uFEFF/, "")
        .split(/\r?\n/)
        .map(l => l.trim())
        .filter(Boolean);
      if (lines.length < 2) {
        showFeedback("ioFeedback", "訂單 CSV 內容為空或缺少資料列。", false);
        return;
      }
      const imported = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        if (cols.length < 8) continue;
        const [orderId, createdAt, buyerName, buyerEmail, buyerAddress, paymentMethod, carrierType, carrierNumber, status, total] = cols;
        if (!orderId) continue;
        imported.push({
          orderId: orderId.trim(),
          createdAt: (createdAt || new Date().toLocaleString("zh-TW")).trim(),
          buyerName: (buyerName || "顧客").trim(),
          buyerEmail: (buyerEmail || "").trim(),
          buyerAddress: (buyerAddress || "").trim(),
          paymentMethod: (paymentMethod || "信用卡").trim(),
          carrierType: (carrierType || "無載具／紙本發票").trim(),
          carrierNumber: (carrierNumber || "").trim(),
          status: (status || "待處理").trim(),
          subtotal: Number(total) || 0,
          discount: 0,
          promoLabel: "無",
          shippingFee: 0,
          total: Number(total) || 0,
          items: []
        });
      }
      if (!imported.length) {
        showFeedback("ioFeedback", "未解析到有效的訂單資料。", false);
        return;
      }
      state.orders = imported;
      saveState();
      renderAll();
      showFeedback("ioFeedback", `已匯入 ${imported.length} 筆訂單資料。`, true);
    } catch {
      showFeedback("ioFeedback", "訂單 CSV 匯入失敗。", false);
    }
  };
  reader.readAsText(file);
}

// ==================== 事件綁定 ====================
function bindEvents() {
  document.getElementById("btnViewClient")?.addEventListener("click", () => {
    state.view = "client";
    saveState();
    renderAll();
  });

  document.getElementById("btnViewMerchant")?.addEventListener("click", () => {
    state.view = "merchant";
    saveState();
    renderAll();
  });

  document.getElementById("btnResetDemo")?.addEventListener("click", () => {
    if (!confirm("確定要還原所有預設商品、關聯分數與示範訂單嗎？")) return;
    state = createDefaultState();
    lastNotifiedOverAmount = 0;
    saveState();
    renderAll();
  });

  document.getElementById("categoryFilter")?.addEventListener("change", e => {
    state.categoryFilter = e.target.value;
    saveState();
    renderProducts();
  });

  document.getElementById("searchInput")?.addEventListener("input", e => {
    state.searchQuery = e.target.value;
    saveState();
    renderProducts();
  });

  document.getElementById("recModeSelect")?.addEventListener("change", e => {
    state.recMode = e.target.value;
    saveState();
    renderRecommendations();
  });

  document.getElementById("includeHistoryInRec")?.addEventListener("change", e => {
    state.includeHistoryInRec = e.target.checked;
    saveState();
    renderRecommendations();
  });

  document.getElementById("btnClearHistory")?.addEventListener("click", () => {
    state.historyIds = [];
    saveState();
    renderHistory();
    renderRecommendations();
  });

  document.getElementById("productGrid")?.addEventListener("click", e => {
    const selBtn = e.target.closest("[data-select-product]");
    if (selBtn) {
      const id = selBtn.getAttribute("data-select-product");
      state.selectedProductId = id;
      state.recMode = "single";
      const modeSel = document.getElementById("recModeSelect");
      if (modeSel) modeSel.value = "single";
      recordHistory(id);
      saveState();
      renderProducts();
      renderRecommendations();
      renderHistory();
      return;
    }

    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(addBtn.getAttribute("data-add-cart"), 1);
    }
  });

  document.getElementById("recommendList")?.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(addBtn.getAttribute("data-add-cart"), 1);
    }
  });

  document.getElementById("historyList")?.addEventListener("click", e => {
    const chip = e.target.closest("[data-history-product]");
    if (!chip) return;
    const id = chip.getAttribute("data-history-product");
    state.selectedProductId = id;
    state.recMode = "single";
    const modeSel = document.getElementById("recModeSelect");
    if (modeSel) modeSel.value = "single";
    recordHistory(id);
    saveState();
    renderAll();
  });

  document.getElementById("budgetInput")?.addEventListener("input", e => {
    state.budget = Math.max(0, Number(e.target.value) || 0);
    saveState();
    renderCart();
    checkOverBudgetNotice(computeCartPricing().finalTotal);
  });

  document.getElementById("promoInput")?.addEventListener("input", e => {
    state.promoCode = e.target.value;
    saveState();
  });

  document.getElementById("btnApplyPromo")?.addEventListener("click", () => {
    const input = document.getElementById("promoInput");
    const raw = (input ? input.value : state.promoCode).trim().toUpperCase();
    state.promoCode = raw;
    const merchantCustomCode = ((state.merchantPromo && state.merchantPromo.customCode) || "").trim().toUpperCase();

    if (!raw) {
      state.appliedPromo = "";
      saveState();
      renderCart();
      showFeedback("checkoutFeedback", "已清除折扣碼。", true);
      return;
    }

    const validCodes = ["SMART200", "CAMP10", "FREESHIP"];
    if (merchantCustomCode) validCodes.push(merchantCustomCode);

    if (validCodes.includes(raw)) {
      state.appliedPromo = raw;
      saveState();
      renderCart();
      checkOverBudgetNotice(computeCartPricing().finalTotal);
      showFeedback("checkoutFeedback", `已套用折扣碼 ${raw}。`, true);
    } else {
      showFeedback("checkoutFeedback", `無效的折扣碼「${raw}」。`, false);
    }
  });

  document.getElementById("merchantPromoForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const enabled = Boolean(document.getElementById("merchantPromoEnabled")?.checked);
    const discountAmount = Math.max(0, Number(document.getElementById("merchantDiscountAmt")?.value) || 0);
    const discountPercent = Math.min(90, Math.max(0, Number(document.getElementById("merchantDiscountPct")?.value) || 0));
    const customCode = (document.getElementById("merchantPromoCode")?.value || "").trim().toUpperCase();
    const customCodeAmount = Math.max(0, Number(document.getElementById("merchantPromoCodeAmt")?.value) || 0);

    state.merchantPromo = {
      enabled,
      discountAmount,
      discountPercent,
      customCode,
      customCodeAmount
    };

    saveState();
    renderCart();
    showFeedback("merchantPromoFeedback", "已儲存商家折扣優惠設定並同步至購物車。", true);
  });

  document.getElementById("paymentMethod")?.addEventListener("change", e => {
    state.paymentMethod = e.target.value;
    saveState();
  });

  document.getElementById("carrierType")?.addEventListener("change", e => {
    state.carrierType = e.target.value;
    saveState();
  });

  document.getElementById("carrierNumber")?.addEventListener("input", e => {
    state.carrierNumber = e.target.value;
    saveState();
  });

  document.getElementById("cartItems")?.addEventListener("click", e => {
    const btn = e.target.closest("[data-cart-delta]");
    if (!btn) return;
    updateCartQty(btn.getAttribute("data-cart-delta"), Number(btn.getAttribute("data-delta")));
  });

  document.getElementById("checkoutForm")?.addEventListener("submit", handleCheckout);

  document.getElementById("btnLookupOrder")?.addEventListener("click", () => {
    const inp = document.getElementById("orderLookupInput");
    state.clientOrderQuery = inp ? inp.value.trim() : "";
    state.showAllClientOrders = false;
    saveState();
    renderClientOrders();
  });

  document.getElementById("btnShowAllClientOrders")?.addEventListener("click", () => {
    state.clientOrderQuery = "";
    state.showAllClientOrders = true;
    const inp = document.getElementById("orderLookupInput");
    if (inp) inp.value = "";
    saveState();
    renderClientOrders();
  });

  document.getElementById("clientOrderLookupResult")?.addEventListener("click", e => {
    const cancelBtn = e.target.closest("[data-cancel-order]");
    if (cancelBtn) {
      const ordId = cancelBtn.getAttribute("data-cancel-order");
      if (confirm(`確定要取消訂單 ${ordId} 嗎？取消後商品庫存將自動回補。`)) {
        cancelOrderAndRestock(ordId);
      }
      return;
    }

    const receiptBtn = e.target.closest("[data-open-receipt]");
    if (receiptBtn) {
      openReceiptModal(receiptBtn.getAttribute("data-open-receipt"));
    }
  });

  document.getElementById("merchantOrderList")?.addEventListener("change", e => {
    const sel = e.target.closest("[data-order-status]");
    if (!sel) return;
    updateOrderStatus(sel.getAttribute("data-order-status"), sel.value);
  });

  document.getElementById("merchantOrderList")?.addEventListener("click", e => {
    const receiptBtn = e.target.closest("[data-open-receipt]");
    if (receiptBtn) {
      openReceiptModal(receiptBtn.getAttribute("data-open-receipt"));
    }
  });

  document.getElementById("addProductForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("newProdId").value.trim();
    const name = document.getElementById("newProdName").value.trim();
    const category = document.getElementById("newProdCategory").value;
    const price = Number(document.getElementById("newProdPrice").value);
    const stock = Number(document.getElementById("newProdStock").value);
    const tags = document
      .getElementById("newProdTags")
      .value.split(/[,，]/)
      .map(t => t.trim())
      .filter(Boolean);

    if (!id || !name || price <= 0 || stock < 0) {
      showFeedback("addProductFeedback", "請填寫有效的商品編號、名稱、單價與庫存。", false);
      return;
    }

    const dupId = state.products.some(p => p.id.toLowerCase() === id.toLowerCase());
    const dupName = state.products.some(p => p.name.toLowerCase() === name.toLowerCase());
    if (dupId) {
      showFeedback("addProductFeedback", `商品編號「${id}」已存在，請勿重複新增。`, false);
      return;
    }
    if (dupName) {
      showFeedback("addProductFeedback", `商品名稱「${name}」已存在，請勿重複新增。`, false);
      return;
    }

    state.products.push({
      id,
      name,
      category,
      price,
      stock,
      active: true,
      tags
    });

    saveState();
    e.target.reset();
    renderAll();
    showFeedback("addProductFeedback", `已新增商品「${name}」（${id}）。`, true);
  });

  document.getElementById("relationForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const source = document.getElementById("relSourceSelect").value;
    const target = document.getElementById("relTargetSelect").value;
    const weight = Math.min(100, Math.max(0, Number(document.getElementById("relWeightInput").value) || 0));

    if (source === target) {
      showFeedback("relationFeedback", "來源商品與目標商品不能相同。", false);
      return;
    }

    const idx = state.relations.findIndex(r => r.source === source && r.target === target);
    if (weight === 0) {
      if (idx !== -1) state.relations.splice(idx, 1);
      showFeedback("relationFeedback", `已移除 ${source} → ${target} 的有向關聯邊。`, true);
    } else if (idx !== -1) {
      state.relations[idx].weight = weight;
      showFeedback("relationFeedback", `已更新 ${source} → ${target} 的關聯分數為 ${weight}。`, true);
    } else {
      state.relations.push({ source, target, weight });
      showFeedback("relationFeedback", `已新增 ${source} → ${target} 的關聯分數為 ${weight}。`, true);
    }

    saveState();
    renderRelationSelectsAndList();
    renderRelationGraph();
    renderMerchantStats();
    renderRecommendations();
  });

  document.getElementById("merchantProductTableBody")?.addEventListener("click", e => {
    const restockBtn = e.target.closest("[data-restock-10]");
    if (restockBtn) {
      const id = restockBtn.getAttribute("data-restock-10");
      const prod = getProductById(id);
      if (prod) {
        prod.stock += 10;
        saveState();
        renderAll();
      }
      return;
    }

    const toggleBtn = e.target.closest("[data-toggle-active]");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-toggle-active");
      const prod = getProductById(id);
      if (prod) {
        prod.active = !prod.active;
        saveState();
        renderAll();
      }
      return;
    }

    const saveBtn = e.target.closest("[data-save-product]");
    if (saveBtn) {
      const id = saveBtn.getAttribute("data-save-product");
      const prod = getProductById(id);
      const row = tbodyRowById(id);
      if (!prod || !row) return;

      const nextPrice = Number(row.querySelector(".edit-price").value);
      const nextStock = Number(row.querySelector(".edit-stock").value);
      const nextTags = row
        .querySelector(".edit-tags")
        .value.split(/[,，]/)
        .map(t => t.trim())
        .filter(Boolean);

      if (nextPrice <= 0 || nextStock < 0) {
        alert("單價需大於 0，庫存不可小於 0。");
        return;
      }

      prod.price = nextPrice;
      prod.stock = nextStock;
      prod.tags = nextTags;
      saveState();
      renderAll();
    }
  });

  document.getElementById("graphCategoryFilter")?.addEventListener("change", e => {
    state.graphCategoryFilter = e.target.value;
    state.selectedGraphNodeId = null;
    saveState();
    renderRelationGraph();
  });

  document.getElementById("btnClearGraphSelection")?.addEventListener("click", () => {
    state.selectedGraphNodeId = null;
    renderRelationGraph();
  });

  document.getElementById("relationGraphSvg")?.addEventListener("click", e => {
    const nodeG = e.target.closest("[data-graph-node]");
    if (!nodeG) return;
    const nodeId = nodeG.getAttribute("data-graph-node");
    state.selectedGraphNodeId = state.selectedGraphNodeId === nodeId ? null : nodeId;
    renderRelationGraph();
  });

  document.getElementById("btnExportJson")?.addEventListener("click", exportJson);
  document.getElementById("importJsonInput")?.addEventListener("change", e => {
    if (e.target.files?.[0]) handleImportJson(e.target.files[0]);
    e.target.value = "";
  });

  document.getElementById("btnExportProductsCsv")?.addEventListener("click", exportProductsCsv);
  document.getElementById("importProductsCsvInput")?.addEventListener("change", e => {
    if (e.target.files?.[0]) handleImportProductsCsv(e.target.files[0]);
    e.target.value = "";
  });

  document.getElementById("btnExportOrdersCsv")?.addEventListener("click", exportOrdersCsv);
  document.getElementById("importOrdersCsvInput")?.addEventListener("change", e => {
    if (e.target.files?.[0]) handleImportOrdersCsv(e.target.files[0]);
    e.target.value = "";
  });

  document.getElementById("btnModalClose")?.addEventListener("click", closeOverBudgetModal);
  document.getElementById("btnModalConfirmOrder")?.addEventListener("click", () => {
    closeOverBudgetModal();
    submitOrderNow();
  });

  document.getElementById("btnCloseReceipt")?.addEventListener("click", closeReceiptModal);
  document.getElementById("btnPrintReceipt")?.addEventListener("click", () => window.print());
}

function tbodyRowById(id) {
  return document.querySelector(`#merchantProductTableBody tr[data-row-id="${CSS.escape(id)}"]`);
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  renderAll();
});
