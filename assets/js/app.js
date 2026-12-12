/* =========================================================
   120 라이프홈즈 — 공통 스크립트
   ========================================================= */

/* ---------- 글자 크기 조절 (접근성) ---------- */
(function () {
  const saved = localStorage.getItem("ch-fs");
  if (saved) document.body.classList.add(saved);
  window.setFontSize = function (size) {
    document.body.classList.remove("fs-large", "fs-xlarge");
    if (size === "large") document.body.classList.add("fs-large");
    if (size === "xlarge") document.body.classList.add("fs-xlarge");
    localStorage.setItem("ch-fs", size === "normal" ? "" : "fs-" + size);
  };
})();

/* ---------- 모바일 메뉴 ---------- */
window.toggleMenu = function () {
  document.querySelector("nav.main")?.classList.toggle("open");
};

/* ---------- 공통 헤더/푸터 주입 ---------- */
// 자매 사이트(생활뉴스) 주소. 추적용 파라미터는 붙이지 않는다.
const NEWS_URL = "https://120lifenews.co.kr/";
function mountChrome(activePage) {
  const header = `
  <div class="access-bar"><div class="wrap">
    <p class="access-msg"><span>어르신들도 보기 편한</span> <span>글자 크기 선택하기</span></p>
    <div class="fs-controls" role="group" aria-label="글자 크기 선택">
      <button type="button" onclick="setFontSize('normal')" aria-label="글자 크기 기본">가</button>
      <button type="button" onclick="setFontSize('large')" aria-label="글자 크기 크게" style="font-size:1.05rem">가</button>
      <button type="button" onclick="setFontSize('xlarge')" aria-label="글자 크기 아주 크게" style="font-size:1.2rem">가</button>
    </div>
  </div></div>
  <header class="site"><div class="wrap">
    <a href="/" class="logo">
      <img src="assets/logo-120lifehomes.png?v=2" alt="120라이프홈즈 · 120 Life HOMES" class="logo-img" width="1405" height="478">
      <span class="logo-tag">전국 요양시설·<br>요양병원 검색</span>
    </a>
    <button class="menu-toggle" onclick="toggleMenu()" aria-label="메뉴">☰</button>
    <nav class="main"><ul>
      <li><a href="/search" data-p="search">요양원·시설 찾기</a></li>
      <li><a href="/hospital" data-p="hospital">요양병원 찾기</a></li>
      <li><a href="/guide" data-p="guide">돌봄 가이드</a></li>
      <li><a href="/consult" data-p="consult">무료 입소 상담</a></li>
      <li><a href="${NEWS_URL}" rel="noopener">120 LIFE NEWS</a></li>
    </ul></nav>
  </div></header>`;

  const footer = `
  <div class="cta-banner"><div class="wrap">
    <h2>어디서부터 알아봐야 할지 막막하신가요?</h2>
    <p>요양 상담 전문가가 조건에 맞는 시설을 무료로 골라 드립니다.</p>
    <a href="/consult" class="btn btn-ghost btn-lg">무료 상담 신청하기</a>
  </div></div>
  <footer class="site"><div class="wrap">
    <div class="cols">
      <div>
        <h4>120 라이프홈즈</h4>
        <p>우리 가족에게 맞는 요양시설을, 전국 어디서나 쉽고 투명하게 찾을 수 있도록 돕는 요양시설 검색 플랫폼입니다.</p>
      </div>
      <div><h4>시설 찾기</h4><ul>
        <li><a href="/search?type=%EB%85%B8%EC%9D%B8%EC%9A%94%EC%96%91%EC%8B%9C%EC%84%A4">노인요양시설(요양원)</a></li>
        <li><a href="/search?type=%EB%85%B8%EC%9D%B8%EC%9A%94%EC%96%91%EA%B3%B5%EB%8F%99%EC%83%9D%ED%99%9C%EA%B0%80%EC%A0%95">그룹홈</a></li>
        <li><a href="/search?type=%EC%A3%BC%EC%95%BC%EA%B0%84%EB%B3%B4%ED%98%B8">주야간보호</a></li>
        <li><a href="/search?type=%EB%B0%A9%EB%AC%B8%EC%9A%94%EC%96%91">방문요양</a></li>
        <li><a href="/search">전체 시설 검색</a></li>
        <li><a href="/hospital">요양병원 찾기</a></li>
      </ul></div>
      <div><h4>가이드</h4><ul>
        <li><a href="/guide-grade">장기요양등급 신청</a></li>
        <li><a href="/guide-cost">비용·지원 제도</a></li>
        <li><a href="/guide-checklist">시설 견학 체크리스트</a></li>
        <li><a href="/guide-dementia">치매 돌봄</a></li>
      </ul></div>
      <div><h4>회사</h4><ul>
        <li><a href="/about">회사 소개</a></li>
        <li><a href="/consult">시설 등록·제휴 문의</a></li>
        <li><a href="${NEWS_URL}" rel="noopener">120 LIFE NEWS · 생활뉴스</a></li>
        <li><a href="/terms">이용약관</a></li>
        <li><a href="/privacy"><strong>개인정보처리방침</strong></a></li>
      </ul></div>
    </div>
    <div class="disclaimer">
      <p style="margin-bottom:10px">
        <strong style="color:#fff">트로피컬리퍼블릭 주식회사</strong> &nbsp;|&nbsp; 사업자등록번호 120-87-70572 &nbsp;|&nbsp;
        대표 박강민<br>
        서울특별시 강남구 테헤란로63길 12, B-322
      </p>
      시설 정보는 <strong>국민건강보험공단</strong>이 공공데이터포털을 통해 제공하는 「장기요양기관」 데이터를 기반으로 하며 매일 갱신됩니다.
      전화·정원·평가등급 등 일부 항목은 순차 보강 중이며, 최신·정확한 정보는 해당 기관 또는
      <em>국민건강보험공단(1577-1000)</em>에 확인하시기 바랍니다.<br>
      © 2026 트로피컬리퍼블릭㈜ · 120 라이프홈즈. All rights reserved.
    </div>
  </div></footer>`;

  document.getElementById("chrome-header").innerHTML = header;
  document.getElementById("chrome-footer").innerHTML = footer;
  if (activePage) {
    const link = document.querySelector(`nav.main a[data-p="${activePage}"]`);
    if (link) link.classList.add("active");
  }
}

/* ---------- 시설 카드 HTML (공공데이터 기반) ---------- */
const _typeColor = {
  "노인요양시설": "#1f8a4c", "노인요양공동생활가정": "#5aa85a", "주야간보호": "#f47b20",
  "단기보호": "#8367d8", "방문요양": "#3a9bd4", "방문간호": "#2f7fb5", "방문목욕": "#3f8f3f",
  "복지용구": "#b5546a", "재가노인지원": "#6a7a8a",
};
function typeColor(t) { return _typeColor[t] || "#6a7a8a"; }
const _typeEmoji = {
  "노인요양시설": "🏥", "노인요양공동생활가정": "🏡", "주야간보호": "☀️", "단기보호": "🗓️",
  "방문요양": "🤝", "방문간호": "💉", "방문목욕": "🛁", "복지용구": "🦽", "재가노인지원": "🧡",
};
function typeEmoji(t) { return _typeEmoji[t] || "🏢"; }

/* 유형 → 브랜드 일러스트/아이콘 파일 슬러그 */
const ASSET_V = "20261120a";
const _typeSlug = {
  "노인요양시설": "nursing", "노인요양공동생활가정": "group", "주야간보호": "daycare",
  "단기보호": "short", "방문요양": "homecare", "방문간호": "nurse", "방문목욕": "bath",
  "복지용구": "welfare", "재가노인지원": "homecare",
};
function typeSlug(t) { return _typeSlug[t] || "nursing"; }
function typeImg(t) { return `assets/media/illus/${typeSlug(t)}.jpg?v=${ASSET_V}`; }
function typeIcon(t) { return `assets/media/icon/${typeSlug(t)}.png?v=${ASSET_V}`; }

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

// 등록명 앞에 붙은 정렬용 기호 제거 (검색은 원본으로 유지, 표시만 정리)
function cleanName(s) {
  let n = String(s == null ? "" : s).replace(/["'“”‘’`]/g, "");
  for (let i = 0; i < 5; i++) {
    const before = n;
    n = n.replace(/^\s*[([][^()[\]]{1,6}[)\]]\s*/, "");             // (A) [1] (AA+1) (+참편한) 등 짧은 괄호 접두
    n = n.replace(/^[\s·.\-_+*~!#^@=?&%$()[\]{}<>|/\\"']+/, "");     // 앞머리 기호
    if (n === before) break;
  }
  n = n.replace(/\s{2,}/g, " ").trim();
  return n.length >= 2 ? n : String(s || "").replace(/["'“”‘’`]/g, "").trim() || String(s || "");
}

function sgName(f) {
  return f.sigungu_nm || (typeof sigunguName === "function" && sigunguName(f.sigungu)) || "";
}
function gradeBadge(g) {
  if (!g) return "";
  const col = { A: "#1f8a4c", B: "#3a9bd4", C: "#e0912f", D: "#c0663a", E: "#b5546a" }[g] || "#6a7a8a";
  return `<span style="display:inline-block;background:${col};color:#fff;border-radius:5px;padding:1px 7px;font-size:.82rem;font-weight:800">평가 ${g}</span>`;
}
function facilityCardHTML(f) {
  const region = [f.sido, sgName(f), f.dong_nm].filter(Boolean).join(" ");
  const isResidential = ["노인요양시설", "노인요양공동생활가정"].includes(f.type_label);
  const addrShort = f.address || region;
  return `
  <a class="facility-card" href="/facility?id=${encodeURIComponent(f.id)}">
    <div class="thumb">
      <img class="t-photo" src="${typeImg(f.type_label)}" alt="" loading="lazy">
    </div>
    <div class="body">
      <div class="type-label">${esc(f.type_label || "장기요양기관")} ${gradeBadge(f.eval_grade)}</div>
      <h3>${esc(cleanName(f.name))}</h3>
      <div class="addr">${esc(addrShort) || "지역 정보 준비중"}</div>
      <div class="meta">
        <div>전화<strong>${f.phone ? esc(f.phone) : "준비중"}</strong></div>
        ${isResidential
          ? `<div>정원<strong>${f.capacity != null ? f.capacity + "명" : "-"}</strong></div>
             <div>현원<strong>${f.current_count != null ? f.current_count + "명" : "준비중"}</strong></div>
             <div>지정일<strong>${f.established_at ? ymd(f.established_at) : "-"}</strong></div>`
          : `<div>지정일<strong>${f.established_at ? ymd(f.established_at) : "-"}</strong></div>
             <div>우편<strong>${f.post_no || "-"}</strong></div>
             <div></div>`}
      </div>
    </div>
  </a>`;
}

/* ---------- 가이드 상세 페이지: 다른 가이드 링크 ---------- */
// 링크 표기 차이("/guide-types" ↔ "guide-types.html" ↔ "/guide-types/")를 같은 페이지로 본다.
function pageKey(href) {
  return String(href || "").replace(/^https?:\/\/[^/]+/, "").replace(/[?#].*$/, "")
    .replace(/^\/+/, "").replace(/\/+$/, "").replace(/\.html$/, "");
}
function renderGuideMore(currentHref) {
  const el = document.getElementById("guide-more");
  if (!el || typeof GUIDES === "undefined") return;
  const others = GUIDES.filter(g => g.href && pageKey(g.href) !== pageKey(currentHref));
  el.innerHTML = `
    <h2>다른 주제별 가이드</h2>
    <ul>
      ${others.map(g => `<li><a href="${g.href}">${esc(g.title)}</a> <span style="color:var(--gray)">— ${esc(g.cat)}</span></li>`).join("")}
    </ul>
    <p style="margin-top:14px"><a href="/guide">← 돌봄 가이드 전체 보기</a></p>`;
}

/* ---------- 쿼리스트링 ---------- */
function qs() {
  return Object.fromEntries(new URLSearchParams(location.search).entries());
}

/* ---------- 페이지 메타(제목·설명·canonical·OG) 갱신 ---------- */
// 정적 페이지는 HTML <head> 에 직접 넣어 두고, 시설 상세처럼 내용이 JS 로 정해지는
// 페이지는 이 함수로 한 번에 맞춘다. 주소는 모두 clean URL(확장자 없음) 기준이다.
const SITE_ORIGIN = "https://www.120lifehomes.com";
const OG_IMAGE_DEFAULT = SITE_ORIGIN + "/assets/media/scene/family.jpg";

function headEl() {
  return document.head || document.getElementsByTagName("head")[0];
}
function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    headEl().appendChild(el);
  }
  el.setAttribute("content", content);
}
function upsertCanonical(href) {
  if (!href) return;
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    headEl().appendChild(el);
  }
  el.setAttribute("href", href);
}
window.setPageMeta = function (opts) {
  opts = opts || {};
  if (opts.title) document.title = opts.title;
  upsertMeta("name", "description", opts.description);
  upsertCanonical(opts.canonical);
  upsertMeta("property", "og:title", opts.ogTitle || opts.title);
  upsertMeta("property", "og:description", opts.ogDescription || opts.description);
  upsertMeta("property", "og:url", opts.canonical);
  upsertMeta("property", "og:type", opts.ogType || "website");
  upsertMeta("property", "og:image", opts.ogImage || OG_IMAGE_DEFAULT);
};
