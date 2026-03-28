const EMBEDDED_CATALOG = {
  "meta": {
    "disclaimer": "실제 가입 금액·혜택은 SK텔레콤·T 우주 공식 채널에서 확인해 주세요. 본 화면은 시연용 샘플 데이터입니다."
  },
  "plans": [
    {
      "id": "youth109",
      "name": "0 청년 109",
      "tagline": "데이터·부가 혜택 균형형 상위 구간",
      "monthlyPriceWon": 109000,
      "data": "무제한",
      "voice": "공식 요금제 기준(음성·문자)",
      "addonsIncluded": ["T 우주 무료", "커피/영화 50% 할인(조건별)"],
      "bulletPoints": ["0 청년 라인업 중 프리미엄에 가까운 옵션", "영상·음악 OTT 조합은 공식 안내 확인"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "youth69",
      "name": "0 청년 69",
      "tagline": "중간 사용량에 맞춘 청년 요금",
      "monthlyPriceWon": 69000,
      "data": "구간별 상이(공식 비교)",
      "voice": "공식 요금제 기준",
      "addonsIncluded": ["T 우주 연계 혜택(조건별)"],
      "bulletPoints": ["월 정액과 데이터 상한을 함께 확인"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "youth43",
      "name": "0 청년 43",
      "tagline": "실속형 청년 구간",
      "monthlyPriceWon": 43000,
      "data": "기본 제공량 중심",
      "voice": "공식 요금제 기준",
      "addonsIncluded": ["필수 부가 위주"],
      "bulletPoints": ["무제한 상위 단과 비교 후 선택 권장"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "platinum",
      "name": "5GX 플래티넘",
      "tagline": "프리미엄 혜택·데이터 구성",
      "monthlyPriceWon": 125000,
      "data": "무제한(공식 조건)",
      "voice": "공식 요금제 기준",
      "addonsIncluded": ["프리미엄 부가 번들"],
      "bulletPoints": ["출장·이동이 많은 직장인에게 자주 비교되는 상위 라인"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "premium",
      "name": "5GX 프리미엄",
      "tagline": "일반 직장인에게 많이 선택되는 중상위 구간",
      "monthlyPriceWon": 95000,
      "data": "무제한(공식 조건)",
      "voice": "공식 요금제 기준",
      "addonsIncluded": ["미디어·생활 혜택(조건별)"],
      "bulletPoints": ["5GX 라인업에서 균형형으로 비교"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "primeplus",
      "name": "5GX 프라임플러스",
      "tagline": "데이터·부가 혜택의 균형형",
      "monthlyPriceWon": 85000,
      "data": "무제한(공식 조건)",
      "voice": "공식 요금제 기준",
      "addonsIncluded": ["생활 밀착형 옵션"],
      "bulletPoints": ["프리미엄 대비 월 정액 절감 목적일 때 비교"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "zem",
      "name": "5G ZEM플러스",
      "tagline": "자녀 단말·안심 서비스 연계",
      "monthlyPriceWon": 55000,
      "data": "가족/자녀 정책에 따름",
      "voice": "공식 요금제 기준",
      "addonsIncluded": ["자녀 안심/위치 등(조건별)"],
      "bulletPoints": ["가족 결합·자녀 단말 조건은 공식 안내 필수"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "senior",
      "name": "5G 시니어 (A~C)",
      "tagline": "시니어 전용 구간 비교",
      "monthlyPriceWon": 45000,
      "data": "구간별 상이",
      "voice": "음성 중심 옵션(공식 기준)",
      "addonsIncluded": ["시니어 프로모션(시기별 상이)"],
      "bulletPoints": ["A~C에 따라 월 정액·데이터가 다름"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "id": "save",
      "name": "T 플랜 세이브",
      "tagline": "실속형 LTE/5G",
      "monthlyPriceWon": 33000,
      "data": "데이터 상한 있음(공식 기준)",
      "voice": "공식 요금제 기준",
      "addonsIncluded": ["필수 옵션 위주"],
      "bulletPoints": ["월 요금 절감 vs 데이터 한도 트레이드오프"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    }
  ],
  "customerSegments": [
    {
      "id": "young",
      "label": "학생·청년",
      "subtitle": "0 청년",
      "summary": "데이터 요금 중 본인에게 맞는 구간을 선택",
      "recommendedPlanIds": ["youth109", "youth69", "youth43", "youth69"]
    },
    {
      "id": "worker",
      "label": "직장인",
      "subtitle": "5G 일반·다이렉트",
      "summary": "업무·이동 패턴에 맞는 요금 비교",
      "recommendedPlanIds": ["platinum", "premium", "primeplus", "premium", "zem"]
    },
    {
      "id": "family",
      "label": "가족·자녀",
      "subtitle": "ZEM·가족 결합",
      "summary": "자녀 단말·가족 단위 옵션 확인",
      "recommendedPlanIds": ["zem"]
    },
    {
      "id": "senior",
      "label": "시니어·실속",
      "subtitle": "시니어·LTE 실속",
      "summary": "시니어 전용과 실속형 구간 비교",
      "recommendedPlanIds": ["senior", "save"]
    }
  ],
  "benefits": [
    {
      "title": "우주패스 all",
      "category": "T 우주 패스",
      "summary": "월 9,900원 · 11번가(포인트/쿠폰), 아마존 무료배송, Google One 100GB",
      "highlights": ["생활·쇼핑 혜택 번들", "우주패스 단독/결합 조건은 공식 확인"],
      "planIds": ["youth109", "premium"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "title": "우주패스 life",
      "category": "T 우주 패스",
      "summary": "월 9,900원 · 편의점(CU/세븐일레븐) 10% 할인, 투썸/메가커피 30% 할인",
      "highlights": ["카페·편의점 할인 중심", "적용 매장·기간은 공식 안내"],
      "planIds": ["youth69", "save"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "title": "넷플릭스·OTT 번들(시연)",
      "category": "미디어",
      "summary": "OTT 조합·우주패스 연계 시 확인할 할인·제휴 조건을 요약합니다.",
      "highlights": ["Wavve·TVING·Disney+ 등은 공식 페이지에서 확인", "요금제별 제휴는 변동 가능"],
      "planIds": ["platinum", "premium"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    },
    {
      "title": "배달·편의 할인(시연)",
      "category": "생활",
      "summary": "배달앱 쿠폰·편의점 할인 등 생활 밀착 혜택을 우주패스와 함께 비교해 보세요.",
      "highlights": ["적용 브랜드는 시기별 변경", "우주패스 life와 함께 보면 이해가 쉬움"],
      "planIds": ["youth69"],
      "detailUrl": "https://www.sktuniverse.co.kr/"
    }
  ],
  "quickQuestions": [
    "0 청년 109 알려줘",
    "청년 요금제 추천해줘",
    "직장인 5GX 뭐가 좋아?",
    "우주패스 life가 뭐야?",
    "OTT랑 같이 쓰려면?",
    "시니어 요금 비교해줘"
  ]
};

function loadCatalog() {
  return Promise.resolve(EMBEDDED_CATALOG);
}

function formatWon(n) {
  return new Intl.NumberFormat("ko-KR").format(n) + "원";
}

/** 카드 상세 모달과 동일 구성의 텍스트 (채팅용) */
function formatPlanChatBlock(catalog, plan) {
  const lines = [
    `「${plan.name}」 ${plan.tagline}`,
    "",
    `월 납부액(부가세 포함·참고): ${formatWon(plan.monthlyPriceWon)} (엑셀 정리본 기준)`,
    `데이터: ${plan.data}`,
    `음성·문자: ${plan.voice}`,
    "",
    "포함·옵션:",
    ...plan.addonsIncluded.map((x) => `  · ${x}`),
    "",
    "상세:",
    ...plan.bulletPoints.map((x) => `  · ${x}`),
    "",
    `※ ${catalog.meta.disclaimer}`,
    "",
    "공식 홈페이지에서 최종 요금·혜택을 확인해 주세요.",
    "  · PC · www.sktuniverse.co.kr",
    "  · 모바일 · m.sktuniverse.co.kr",
  ];
  return lines.join("\n");
}

/** 혜택 카드 모달과 동일 구성의 텍스트 (채팅용) */
function formatBenefitChatBlock(catalog, b) {
  const related = b.planIds
    .map((id) => planById(catalog, id))
    .filter(Boolean)
    .map((p) => p.name);
  const lines = [
    `「${b.title}」 (${b.category})`,
    b.summary,
    "",
    "확인 포인트:",
    ...b.highlights.map((x) => `  · ${x}`),
    "",
    `연관 요금제(참고): ${related.join(", ") || "—"}`,
    "",
    `※ ${catalog.meta.disclaimer}`,
    "",
    "공식: www.sktuniverse.co.kr · m.sktuniverse.co.kr",
  ];
  return lines.join("\n");
}

function formatSegmentChatBlock(catalog, seg) {
  const uniq = [...new Set(seg.recommendedPlanIds)];
  const lines = [
    `[${seg.label}] ${seg.subtitle}`,
    seg.summary,
    "",
    "비교해 볼 요금제(이름을 입력하면 위와 같은 상세를 채팅으로 알려드려요):",
  ];
  uniq.slice(0, 6).forEach((id) => {
    const p = planById(catalog, id);
    if (p) lines.push(`  · ${p.name} — 월 ${formatWon(p.monthlyPriceWon)} · ${p.data}`);
  });
  lines.push("", "예: 「0 청년 109 알려줘」「5GX 프리미엄 상세」");
  return lines.join("\n");
}

function planById(catalog, id) {
  return catalog.plans.find((p) => p.id === id);
}

function openPlanModal(catalog, plan) {
  const modal = document.getElementById("detail-modal");
  const title = document.getElementById("detail-title");
  const body = document.getElementById("detail-body");
  const link = document.getElementById("detail-official");

  title.textContent = plan.name;
  link.href = plan.detailUrl;

  body.innerHTML = `
    <p style="margin:0 0 10px;color:#c4b5fd;font-weight:600">${plan.tagline}</p>
    <dl>
      <dt>월 납부액(부가세 포함)</dt><dd>${formatWon(plan.monthlyPriceWon)} <span style="opacity:.85">(엑셀 정리본 기준)</span></dd>
      <dt>데이터</dt><dd>${plan.data}</dd>
      <dt>음성</dt><dd>${plan.voice}</dd>
      <dt>포함·옵션</dt><dd>
        <ul>${plan.addonsIncluded.map((x) => `<li>${x}</li>`).join("")}</ul>
      </dd>
      <dt>상세</dt><dd>
        <ul>${plan.bulletPoints.map((x) => `<li>${x}</li>`).join("")}</ul>
      </dd>
    </dl>
    <p style="margin-top:14px;font-size:12px;color:#a8a3b3">${catalog.meta.disclaimer}</p>
  `;
  modal.hidden = false;
}

function openBenefitModal(catalog, b) {
  const modal = document.getElementById("detail-modal");
  const title = document.getElementById("detail-title");
  const body = document.getElementById("detail-body");
  const link = document.getElementById("detail-official");

  title.textContent = b.title;
  link.href = b.detailUrl;

  const related = b.planIds
    .map((id) => planById(catalog, id))
    .filter(Boolean)
    .map((p) => p.name);

  body.innerHTML = `
    <p style="margin:0 0 10px;color:#c4b5fd;">${b.category}</p>
    <p style="margin:0 0 12px;">${b.summary}</p>
    <dl>
      <dt>확인 포인트</dt><dd><ul>${b.highlights.map((x) => `<li>${x}</li>`).join("")}</ul></dd>
      <dt>연관 요금제 (시연 데이터)</dt><dd>${related.join(", ") || "—"}</dd>
    </dl>
    <p style="margin-top:14px;font-size:12px;color:#a8a3b3">${catalog.meta.disclaimer}</p>
  `;
  modal.hidden = false;
}

function closeModal() {
  const modal = document.getElementById("detail-modal");
  modal.hidden = true;
  const title = document.getElementById("detail-title");
  if (title) title.textContent = "요금제·혜택 상세";
}

function renderSegments(catalog) {
  const host = document.getElementById("segment-list");
  host.innerHTML = "";
  catalog.customerSegments.forEach((seg) => {
    const el = document.createElement("article");
    el.className = "info-card";
    el.innerHTML = `
      <h3>${seg.label}</h3>
      <p class="sub">${seg.subtitle} — ${seg.summary}</p>
      <div class="chips"></div>
    `;
    const chips = el.querySelector(".chips");
    const ids = seg.recommendedPlanIds.slice(0, 3);
    ids.forEach((pid) => {
      const p = planById(catalog, pid);
      if (!p) return;
      const c = document.createElement("button");
      c.type = "button";
      c.className = "chip";
      c.textContent = p.name + " · 상세";
      c.addEventListener("click", (e) => {
        e.stopPropagation();
        openPlanModal(catalog, p);
      });
      chips.append(c);
    });
    if (seg.recommendedPlanIds.length > 3) {
      const more = document.createElement("span");
      more.className = "chip-more";
      more.textContent = `외 ${seg.recommendedPlanIds.length - 3}건`;
      chips.append(more);
    }
    el.addEventListener("click", () => {
      const first = seg.recommendedPlanIds.map((id) => planById(catalog, id)).find(Boolean);
      if (first) openPlanModal(catalog, first);
    });
    host.append(el);
  });
}

function renderBenefits(catalog) {
  const host = document.getElementById("benefit-list");
  host.innerHTML = "";
  catalog.benefits.forEach((b) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "info-card";
    el.innerHTML = `
      <h3>${b.title}</h3>
      <p class="sub">${b.category} · ${b.summary.slice(0, 80)}${b.summary.length > 80 ? "…" : ""}</p>
      <div class="chips"><span class="chip">혜택 자세히</span></div>
    `;
    el.addEventListener("click", () => openBenefitModal(catalog, b));
    host.append(el);
  });
}

function appendMessage(text, who) {
  const log = document.getElementById("chat-log");
  const scroll = document.getElementById("helper-scroll");
  const row = document.createElement("div");
  row.className = `msg ${who}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.append(bubble);
  log.append(row);
  requestAnimationFrame(() => {
    if (scroll) scroll.scrollTop = scroll.scrollHeight;
  });
}

function findPlanByKeyword(catalog, q) {
  const qq = q.replace(/\s/g, "");
  return catalog.plans.find((p) => {
    const n = p.name.replace(/\s/g, "");
    return n && (qq.includes(n) || n.includes(qq)) && qq.length > 2;
  });
}

function findBenefitByKeyword(catalog, q) {
  const t = q.toLowerCase();
  return catalog.benefits.find((b) => {
    const blob = `${b.title} ${b.summary} ${(b.highlights || []).join(" ")}`.toLowerCase();
    return blob.includes(t) || t.split(/[^가-힣a-z0-9]+/).some((w) => w.length > 1 && blob.includes(w));
  });
}

/** '우주패스 life' / '우주패스 all' 등 상품명으로 혜택 고정 매칭 (채팅·빠른질문용) */
function pickUniversePassBenefit(catalog, qraw) {
  const ql = qraw.trim().toLowerCase();
  const list = catalog.benefits.filter((x) => x.category === "T 우주 패스");
  if (!list.length) return null;
  if (!/우주패스|우주\s*패스|universe\s*pass|universepass/i.test(ql.replace(/\s/g, ""))) {
    return null;
  }
  if (/\blife\b|라이프|라이프\b/i.test(ql)) {
    return list.find((x) => /life/i.test(x.title)) || null;
  }
  if (/\ball\b|패스\s*올|우주패스\s*올/i.test(ql)) {
    return list.find((x) => /\ball\b/i.test(x.title)) || null;
  }
  return null;
}

function answerUser(catalog, qraw) {
  const q = qraw.trim();
  const ql = q.toLowerCase();
  if (!q) return "질문을 입력해 주세요.";

  const planHit =
    findPlanByKeyword(catalog, q) ||
    catalog.plans.find((p) => ql.includes(p.name.toLowerCase().replace(/\s/g, "")));

  if (planHit) {
    return formatPlanChatBlock(catalog, planHit);
  }

  if (/학생|청년|young/.test(ql)) {
    const seg = catalog.customerSegments.find((s) => s.id === "young");
    return formatSegmentChatBlock(catalog, seg);
  }
  if (/직장|worker|회사|5gx|5g\s*일반/.test(ql)) {
    const seg = catalog.customerSegments.find((s) => s.id === "worker");
    return formatSegmentChatBlock(catalog, seg);
  }
  if (/가족|결합|자녀|키즈|zem/.test(ql)) {
    const seg = catalog.customerSegments.find((s) => s.id === "family");
    return formatSegmentChatBlock(catalog, seg);
  }
  if (/시니어|부모|어르신|lte/i.test(ql)) {
    const seg = catalog.customerSegments.find((s) => s.id === "senior");
    return formatSegmentChatBlock(catalog, seg);
  }
  if (/ott|영상|넷플|wavve|flo|티빙/.test(ql)) {
    const b =
      catalog.benefits.find((x) => /넷플|ott|wavve|flo|티빙|미디어/.test(x.title + x.summary)) ||
      findBenefitByKeyword(catalog, "넷플");
    if (b) return formatBenefitChatBlock(catalog, b);
  }
  if (/배달|배민|쿠폰|편의점|스타벅/.test(ql)) {
    const b =
      catalog.benefits.find((x) => /배달|배민|쿠폰|편의점/.test(x.summary + x.title)) ||
      findBenefitByKeyword(catalog, "배달");
    if (b) return formatBenefitChatBlock(catalog, b);
  }
  if (/우주패스|우주\s*패스|universe\s*pass/i.test(ql)) {
    const byName = pickUniversePassBenefit(catalog, qraw);
    if (byName) return formatBenefitChatBlock(catalog, byName);
    const b = catalog.benefits
      .filter((x) => x.category === "T 우주 패스")
      .find((x) => {
        const compact = x.title.toLowerCase().replace(/\s/g, "");
        return ql.replace(/\s/g, "").includes(compact);
      });
    if (b) return formatBenefitChatBlock(catalog, b);
    const list = catalog.benefits
      .filter((x) => x.category === "T 우주 패스")
      .map((x) => x.title)
      .join(", ");
    return [
      `T 우주 패스 종류(참고): ${list}`,
      "",
      "원하시는 상품명(예: 우주패스 life)을 입력하면 카드와 같은 혜택 상세를 채팅으로 알려드려요.",
      "공식: www.sktuniverse.co.kr · m.sktuniverse.co.kr",
    ].join("\n");
  }
  if (/비교|추천/.test(ql)) {
    return [
      "위 요금제 카드의 「상세」와 같은 내용을, 요금제 이름을 채팅에 적으면 그대로 안내해 드려요.",
      "예: 「5GX 프리미엄」「0 청년 109 상세」",
      "혜택은 「우주패스 life」처럼 적어 주세요.",
      "공식 최종 안내: www.sktuniverse.co.kr · m.sktuniverse.co.kr",
    ].join("\n");
  }

  return [
    "요금제 이름을 입력하면 카드 상세와 같은 정보를, 「우주패스 life」처럼 적으면 혜택 상세를 채팅으로 보내 드려요.",
    "예: 0 청년 109 · 5GX 프리미엄 · 우주패스 life가 뭐야?",
    "「빠른 질문」을 눌러 보셔도 됩니다.",
  ].join("\n");
}

function initQuickTab(catalog) {
  const host = document.getElementById("quick-list");
  if (!host) return;
  host.innerHTML = "";
  catalog.quickQuestions.forEach((text) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "quick-tab-btn";
    b.textContent = text;
    b.addEventListener("click", () => {
      document.getElementById("chat-input").value = text;
      document.getElementById("chat-form").requestSubmit();
    });
    host.append(b);
  });
}

function main() {
  loadCatalog()
    .then((catalog) => {
      renderSegments(catalog);
      renderBenefits(catalog);
      initQuickTab(catalog);
      appendMessage(
        "안녕하세요. 위 요금제 카드의 「상세」와 같은 내용을 요금제 이름으로 물어보시면 채팅으로도 안내해 드려요.\n공식 요금·혜택은 www.sktuniverse.co.kr · m.sktuniverse.co.kr 에서 꼭 확인해 주세요.",
        "bot"
      );

      document.getElementById("chat-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("chat-input");
        const text = input.value.trim();
        if (!text) return;
        appendMessage(text, "user");
        input.value = "";
        setTimeout(() => appendMessage(answerUser(catalog, text), "bot"), 400);
      });

      document.getElementById("reset-chat").addEventListener("click", () => {
        document.getElementById("chat-log").innerHTML = "";
        appendMessage(
          "대화가 초기화되었습니다. 요금제 이름을 입력하면 카드 상세와 동일한 안내를 드릴 수 있어요.",
          "bot"
        );
      });

      document.querySelectorAll("[data-close-modal]").forEach((el) => {
        el.addEventListener("click", closeModal);
      });

      window.__catalog = catalog;
    })
    .catch(() => {
      appendMessage("데이터를 불러오지 못했습니다. 페이지를 새로고침해 주세요.", "bot");
    });
}

let helperStarted = false;

/** 단일 페이지(app.js)에서 한 번만 호출 */
function initHelper() {
  if (helperStarted) return;
  helperStarted = true;
  main();
}


function applyRoute() {
  const helper = location.hash === "#helper";
  document.body.classList.toggle("home", !helper);
  document.body.classList.toggle("helper", helper);
  document.title = helper ? "T 우주 도우미" : "T 우주 — 홈";
}

document.querySelectorAll("#view-home .product-card").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.98)";
    setTimeout(() => {
      btn.style.transform = "";
    }, 120);
  });
});

applyRoute();
window.addEventListener("hashchange", applyRoute);

document.getElementById("helper-back")?.addEventListener("click", (e) => {
  e.preventDefault();
  if (location.hash === "#helper") {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    applyRoute();
  }
});

initHelper();
