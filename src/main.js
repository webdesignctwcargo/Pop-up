import "./styles/main.css";
import { $, $$, esc, fmt } from "./lib/utils.js";
import { ALL } from "./lib/constants.js";
import { createSeedItems } from "./data/seed.js";
import { getStatus } from "./lib/status.js";
import { filterItems } from "./lib/filter.js";
import { paginate } from "./lib/paginate.js";
import { USER, diff } from "./lib/history.js";
import { puHTML } from "./components/popup.js";
import { PAGES } from "../config/app.config.js";
import { applyLanguage, getLanguage, setLanguage, t } from "./lib/i18n.js";

let items = createSeedItems();
let editId = null,
  pDev = "desktop",
  sDev = "desktop",
  stats = {},
  seen = {},
  fileSrc = "",
  nid = 13,
  pg = 1,
  ps = 5,
  listNotice = null,
  messageState = null,
  toastState = null;
const st = (p) => getStatus(p);
const statusKey = {
  Active: "status.active",
  Scheduled: "status.scheduled",
  Expired: "status.expired",
  Draft: "status.draft",
};
const bump = (id, k) => {
  stats[id] = stats[id] || { i: 0, c: 0, x: 0 };
  stats[id][k]++;
  rows();
};

function filt() {
  return filterItems(items, {
    q: $("#fq").value,
    status: $("#fs").value,
    from: $("#fd1").value,
    to: $("#fd2").value,
  });
}
function slicePg(a) {
  const P = paginate(a, pg, ps),
    n = P.total,
    pages = P.pages;
  pg = P.page;
  const s0 = P.start,
    e0 = P.end;
  $("#pginfo").textContent = n
    ? t("list.pageInfo", { start: s0 + 1, end: e0, total: n })
    : t("list.noItems");
  const nums = [];
  for (let i = 1; i <= pages; i++)
    if (pages <= 7 || i === 1 || i === pages || Math.abs(i - pg) <= 1) nums.push(i);
  let h = `<button class="btn" data-p="${pg - 1}" ${pg === 1 ? "disabled" : ""}>${t("pagination.previous")}</button>`,
    last = 0;
  nums.forEach((i) => {
    if (i - last > 1) h += `<span class="note">…</span>`;
    h += `<button class="btn${i === pg ? " on" : ""}" data-p="${i}" ${i === pg ? 'aria-current="page"' : ""} aria-label="${t("list.page", { page: i })}">${i}</button>`;
    last = i;
  });
  h += `<button class="btn" data-p="${pg + 1}" ${pg === pages ? "disabled" : ""}>${t("pagination.next")}</button>`;
  $("#pgn").innerHTML = h;
  $("#pgn").hidden = pages < 2;
  return a.slice(s0, e0);
}
function rows() {
  const L = filt();
  $("#fcnt").textContent =
    L.length === items.length
      ? t("list.total", { total: items.length })
      : t("list.matching", { count: L.length, total: items.length });
  $("#rows").innerHTML =
    slicePg([...L].sort((a, b) => a.prio - b.prio))
      .map((p) => {
        const s = st(p),
          stat = stats[p.id] || { i: 0, c: 0, x: 0 };
        return `<tr><td>${esc(p.title)}</td><td>${t(`kind.${p.kind}`)}</td><td>${t(`media.${p.mt}`)}</td><td>${p.cr.slice(0, 10)}</td><td>${p.start.replace("T", " ")} → ${p.end ? p.end.replace("T", " ") : t("date.unlimited")}</td><td>${p.prio}</td><td><span class="tag s-${s}">${t(statusKey[s])}</span></td><td>${stat.i} / ${stat.c} / ${stat.x}</td><td><button class="btn" data-e="${p.id}">${t("action.edit")}</button> <button class="btn" data-c="${p.id}">${t("action.copy")}</button> <button class="btn dg" data-d="${p.id}">${t("action.delete")}</button></td></tr>`;
      })
      .join("") ||
    `<tr><td colspan="9">${items.length ? t("list.noMatches") : t("list.empty")}</td></tr>`;
  renderListNotice();
}
function setListNotice(key, params = {}, type = "o") {
  listNotice = key ? { key, params, type } : null;
  renderListNotice();
}
function renderListNotice() {
  const m = $("#lmsg");
  m.textContent = listNotice ? t(listNotice.key, listNotice.params) : "";
  m.className = `msg ${listNotice ? listNotice.type : ""}`;
}

function read() {
  return {
    id: editId,
    title: $("#title").value.trim(),
    kind: $("#kind").value,
    mt: $("#mt").value,
    src: fileSrc,
    bg: $("#bg").value,
    alt: $("#alt").value.trim(),
    desc: "",
    cta: "",
    lt: $("#lt").value,
    page: $("#lt").value === "internal" ? $("#ipage").value : "",
    url: $("#lt").value === "external" ? $("#url").value.trim() : "",
    start: $("#start").value,
    end: $("#end").value,
    prio: +$("#prio").value || 1,
    delay: Math.min(30, Math.max(0, +$("#delay").value || 0)),
    freq: $("#freq").value,
    devs: $$("#devs input:checked").map((i) => i.value),
    nm: $("#nm").checked,
    oc: $("#oc").checked,
    pub: $("#pub").checked,
  };
}
function fill(p) {
  $("#title").value = p.title;
  $("#kind").value = p.kind;
  $("#mt").value = p.mt;
  fileSrc = p.src || "";
  $("#bg").value = p.bg || "solid";
  $("#file").value = "";
  $("#alt").value = p.alt;
  $("#lt").value = p.lt || "none";
  $("#ipage").value = p.page || "";
  $("#url").value = p.url || "";
  ltui();
  $("#start").value = p.start;
  $("#end").value = p.end;
  $("#prio").value = p.prio;
  $("#delay").value = p.delay;
  $("#freq").value = p.freq;
  $$("#devs input").forEach((i) => (i.checked = p.devs.includes(i.value)));
  $("#nm").checked = p.nm;
  $("#oc").checked = p.oc;
  $("#pub").checked = p.pub;
  dirty = false;
  pv();
}
const blank = () => ({
  title: "",
  kind: "promo",
  mt: "image",
  src: "",
  bg: "solid",
  alt: "",
  desc: "",
  cta: "",
  url: "",
  lt: "none",
  page: "",
  start: fmt(new Date()),
  end: "",
  prio: items.length + 1,
  delay: 1,
  freq: "always",
  devs: ALL,
  nm: true,
  oc: true,
  pub: false,
});
function msg(key, c) {
  const m = $("#msg");
  messageState = key ? { key, type: c || "" } : null;
  m.textContent = key ? t(key) : "";
  m.className = "msg " + (c || "");
}
function validate(p) {
  if (!p.title) return "validation.title";
  if (!p.alt) return "validation.alt";
  if (!p.start) return "validation.start";
  if (p.end && new Date(p.end) <= new Date(p.start)) return "validation.end";
  if (p.lt === "internal" && !p.page) return "validation.destination";
  if (p.lt === "external" && !/^https:\/\/\S+/.test(p.url)) return "validation.url";
  if (!p.devs.length) return "validation.devices";
  return "";
}

function pv() {
  const p = read();
  const f = $("#pfr");
  f.dataset.dev = pDev;
  f.innerHTML = homeMockHTML() + puHTML(p);
  f.querySelector(".x").onclick = () => {
    f.querySelector(".ov").remove();
  };
}

function homeMockHTML() {
  return `<div class="mock" aria-hidden="true"><div class="mock-nav"><i class="mock-logo"></i><div class="mock-nav-links"><i></i><i></i><i></i></div><i class="mock-user"></i></div><div class="mock-hero"><div class="mock-copy"><i></i><i></i><i></i></div><i class="mock-art"></i></div><div class="mock-products"><p>${esc(t("site.homeContent"))}</p><div class="mock-cards"><i></i><i></i><i></i></div></div></div>`;
}

/* ผู้เข้าชม */
function eligible() {
  return items
    .filter(
      (p) =>
        st(p) === "Active" &&
        p.devs.includes(sDev) &&
        !(p.freq === "once" && seen[p.id]) &&
        !seen["h" + p.id],
    )
    .sort((a, b) => (b.kind === "alert") - (a.kind === "alert") || a.prio - b.prio)
    .slice(0, 3);
}
let timer,
  queue = [];
function site() {
  clearTimeout(timer);
  const f = $("#sfr");
  f.dataset.dev = sDev;
  f.innerHTML = homeMockHTML();
  queue = eligible();
  nxt();
}
function nxt() {
  const f = $("#sfr");
  f.querySelector(".ov")?.remove();
  if (!queue.length) return;
  const L = queue,
    hid = {},
    viewed = {};
  let i = 0;
  timer = setTimeout(
    () => {
      const close = () => {
        Object.keys(hid).forEach((k) => hid[k] && (seen["h" + k] = true));
        bump(L[i].id, "x");
        f.querySelector(".ov")?.remove();
      };
      const go = (d, s) => {
        i = (i + d + L.length) % L.length;
        draw(s);
      };
      const draw = (sel) => {
        const p = L[i];
        f.querySelector(".ov")?.remove();
        f.insertAdjacentHTML("beforeend", puHTML(p));
        const ov = f.querySelector(".ov"),
          pu = ov.querySelector(".pu");
        if (!viewed[p.id]) {
          viewed[p.id] = 1;
          bump(p.id, "i");
          if (p.freq === "once") seen[p.id] = true;
        }
        const dn = ov.querySelector(".dn");
        if (dn) {
          dn.checked = !!hid[p.id];
          dn.onchange = () => {
            hid[p.id] = dn.checked;
          };
        }
        if (L.length > 1) {
          ov.insertAdjacentHTML(
            "beforeend",
            `<div class="dots">${L.map((q, k) => `<button class="dt${k === i ? " on" : ""}" data-k="${k}" aria-label="${t("popup.slide", { number: k + 1 })}"></button>`).join("")}</div>`,
          );
          ov.querySelectorAll(".dt").forEach(
            (b) =>
              (b.onclick = () => {
                i = +b.dataset.k;
                draw(".dt.on");
              }),
          );
        }
        let sx = 0;
        pu.ontouchstart = (e) => {
          sx = e.touches[0].clientX;
        };
        pu.ontouchend = (e) => {
          const d = e.changedTouches[0].clientX - sx;
          if (L.length > 1 && Math.abs(d) > 50) go(d < 0 ? 1 : -1, ".x");
        };
        ov.querySelector(".x").onclick = close;
        ov.onclick = (e) => {
          if (e.target === ov && p.oc) close();
        };
        ov.querySelector(".lk")?.addEventListener("click", () => bump(p.id, "c"));
        ov.onkeydown = (e) => {
          if (e.key === "Escape") close();
          if (L.length > 1 && e.key === "ArrowRight") go(1, ".dt.on");
          if (L.length > 1 && e.key === "ArrowLeft") go(-1, ".dt.on");
          if (e.key === "Tab") {
            const q = [...ov.querySelectorAll("button,a,input,video")],
              a = q[0],
              z = q[q.length - 1];
            if (e.shiftKey && document.activeElement === a) {
              e.preventDefault();
              z.focus();
            } else if (!e.shiftKey && document.activeElement === z) {
              e.preventDefault();
              a.focus();
            }
          }
        };
        (ov.querySelector(sel || ".x") || ov.querySelector(".x")).focus();
      };
      draw();
    },
    Math.max(0, L[0].delay) * 1000,
  );
}

/* events */
$$(".tabs .btn").forEach(
  (b) =>
    (b.onclick = () =>
      guard(() => {
        $$(".tabs .btn").forEach((x) => x.classList.toggle("on", x === b));
        $("#cms").hidden = b.dataset.t !== "cms";
        $("#site").hidden = b.dataset.t !== "site";
        if (b.dataset.t === "site") site();
        else pv();
      })),
);
$("#pdev").onclick = (e) => {
  const d = e.target.dataset.d;
  if (!d) return;
  pDev = d;
  $$("#pdev .btn").forEach((b) => b.classList.toggle("on", b.dataset.d === d));
  pv();
};
$("#sdev").onclick = (e) => {
  const d = e.target.dataset.d;
  if (!d) return;
  sDev = d;
  $$("#sdev [data-d]").forEach((b) => b.classList.toggle("on", b.dataset.d === d));
  site();
};
$("#rerun").onclick = site;
$("#clr").onclick = () => {
  seen = {};
  site();
};
$$("#cms .f input,#cms .f select,#cms .f textarea").forEach((i) =>
  i.addEventListener("input", () => {
    dirty = true;
    pv();
  }),
);
$("#file").onchange = (e) => {
  const f = e.target.files[0];
  if (!f) return;
  if (f.size > 3 * 1024 * 1024) {
    msg("upload.tooLarge", "e");
    e.target.value = "";
    return;
  }
  const r = new FileReader();
  r.onload = () => {
    fileSrc = r.result;
    if (f.type.startsWith("video")) $("#mt").value = "video";
    else if (f.type === "image/gif") $("#mt").value = "gif";
    else $("#mt").value = "image";
    msg("upload.success", "o");
    dirty = true;
    pv();
  };
  r.readAsDataURL(f);
};
$("#new").onclick = () => {
  editId = null;
  $("#ft").textContent = t("form.new");
  fill(blank());
  dirty = true;
  msg("");
  view("edit");
  $("#title").focus();
};
$("#reset").onclick = $("#new").onclick;
$("#back").onclick = () => guard(() => view("list"));
const historyFieldKey = {
  หัวข้อ: "history.field.title",
  ประเภทเนื้อหา: "history.field.kind",
  ประเภทสื่อ: "history.field.mt",
  ไฟล์สื่อ: "history.field.src",
  "พื้นหลัง Pop-up": "history.field.bg",
  "Alt Text": "history.field.alt",
  การนำทางเมื่อคลิกภาพ: "history.field.nav",
  "วัน-เวลาเริ่ม": "history.field.start",
  "วัน-เวลาสิ้นสุด": "history.field.end",
  ลำดับ: "history.field.prio",
  "Delay (วินาที)": "history.field.delay",
  ความถี่การแสดง: "history.field.freq",
  อุปกรณ์เป้าหมาย: "history.field.devs",
  "ตัวเลือก ไม่ต้องแสดงอีกวันนี้": "history.field.nm",
  "คลิก Overlay เพื่อปิด": "history.field.oc",
  เผยแพร่: "history.field.pub",
};
const historyValueKey = {
  โปรโมชั่น: "kind.promo",
  ข่าว: "kind.news",
  แจ้งเตือน: "kind.alert",
  รูปภาพ: "media.image",
  GIF: "media.gif",
  วิดีโอ: "media.video",
  ไฟล์ที่อัปโหลด: "media.uploaded",
  ภาพตัวอย่าง: "media.sample",
  ไฟล์เดิม: "media.old",
  ไฟล์ใหม่: "media.new",
  มีพื้นหลัง: "background.solid",
  โปร่งใส: "background.transparent",
  ไม่กำหนด: "date.unlimited",
  "(ว่าง)": "empty.value",
  เปิด: "value.on",
  ปิด: "value.off",
  ทุกครั้ง: "frequency.shortAlways",
  "ครั้งเดียวต่อ Session/วัน": "frequency.shortOnce",
  ไม่นำทาง: "navigation.none",
  bg: "history.field.bg",
};
function historyField(value) {
  return historyFieldKey[value] ? t(historyFieldKey[value]) : value;
}
function historyValue(value) {
  if (historyValueKey[value]) return t(historyValueKey[value]);
  const internal = value.match(/^หน้าภายใน (.+)$/);
  if (internal) return t("navigation.internal", { path: internal[1] });
  const external = value.match(/^ลิงก์ (.+)$/);
  if (external) return t("navigation.external", { url: external[1] });
  return value;
}
function historyUser(value) {
  return value === "ผู้ดูแลระบบ (Admin)" && getLanguage() === "en" ? "Administrator (Admin)" : value;
}
function historyAction(value) {
  if (value === "สร้าง") return t("history.created");
  if (value === "แก้ไข") return t("history.edited");
  const duplicate = value.match(/^สร้าง \(ทำสำเนาจาก "(.+)"\)$/);
  return duplicate ? t("history.duplicate", { title: duplicate[1] }) : value;
}
function hist() {
  const c = $("#hcard"),
    p = items.find((i) => i.id === editId);
  if (!editId || !p) {
    c.hidden = true;
    return;
  }
  c.hidden = false;
  const H = [...p.hist].reverse();
  $("#hcnt").textContent = t("history.count", { count: H.length });
  $("#hbody").innerHTML = H.map(
    (h) =>
      `<tr><td>${esc(h.t.replace("T", " "))}</td><td>${esc(historyUser(h.u))}</td><td><span class="tag">${esc(historyAction(h.a))}</span></td><td class="wr">${h.ch.length ? h.ch.map((c) => `<div><b>${esc(historyField(c.f))}</b>: ${esc(historyValue(c.a))} → ${esc(historyValue(c.b))}</div>`).join("") : t("history.blank")}</td></tr>`,
  ).join("");
}
const pageKeys = {
  "/products": "page.products",
  "/promotions": "page.promotions",
  "/news": "page.news",
  "/news/new-branch": "page.newBranch",
  "/member/register": "page.register",
  "/contact": "page.contact",
  "/about": "page.about",
};
function pageName(path) {
  const page = PAGES.find((item) => item[0] === path);
  return page ? t(pageKeys[path]) : path;
}
function populatePages() {
  const selected = $("#ipage").value;
  $("#ipage").innerHTML =
    `<option value="">${t("form.choosePage")}</option>` +
    PAGES.map(
      (x) => `<option value="${esc(x[0])}">${esc(pageName(x[0]))} (${esc(x[0])})</option>`,
    ).join("");
  $("#ipage").value = selected;
}
populatePages();
function ltui() {
  const v = $("#lt").value;
  $("#ltint").hidden = v !== "internal";
  $("#ltext").hidden = v !== "external";
}
$("#lt").addEventListener("input", ltui);
let tt;
function toast(key, params = {}) {
  const e = $("#toast");
  toastState = { key, params };
  e.textContent = t(key, params);
  e.hidden = false;
  clearTimeout(tt);
  tt = setTimeout(() => {
    e.hidden = true;
    toastState = null;
  }, 3500);
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a.lk[data-int]");
  if (a) {
    e.preventDefault();
    const path = a.dataset.int;
    toast("toast.internal", { name: pageName(path), path });
  }
});
function view(v) {
  $("#vlist").hidden = v !== "list";
  $("#vedit").hidden = v !== "edit";
  if (v === "edit") {
    pv();
    hist();
  }
  window.scrollTo(0, 0);
}
let dirty = false,
  pend = null;
function closeDlg() {
  $("#dlg").hidden = true;
}
function guard(fn) {
  if (!dirty) {
    fn();
    return;
  }
  pend = fn;
  $("#dlg").hidden = false;
  $("#dstay").focus();
}
$("#dstay").onclick = closeDlg;
$("#dleave").onclick = () => {
  dirty = false;
  closeDlg();
  view("list");
  const f = pend;
  pend = null;
  f && f();
};
$("#dsave").onclick = () => {
  $("#save").onclick();
  closeDlg();
  if (dirty) return;
  view("list");
  const f = pend;
  pend = null;
  f && f();
};
$("#dlg").onkeydown = (e) => {
  if (e.key === "Escape") closeDlg();
  if (e.key === "Tab") {
    const q = [...$("#dlg").querySelectorAll("button")],
      a = q[0],
      z = q[q.length - 1];
    if (e.shiftKey && document.activeElement === a) {
      e.preventDefault();
      z.focus();
    } else if (!e.shiftKey && document.activeElement === z) {
      e.preventDefault();
      a.focus();
    }
  }
};
let delP = null;
function askDel(p) {
  delP = p;
  renderDeleteText();
  $("#dlgdel").hidden = false;
  $("#delno").focus();
}
function renderDeleteText() {
  if (delP) $("#deltx").textContent = t("dialog.deleteText", { title: delP.title });
}
function closeDel(back) {
  $("#dlgdel").hidden = true;
  if (back && delP) {
    const b = document.querySelector(`[data-d="${delP.id}"]`);
    b && b.focus();
  }
}
$("#delno").onclick = () => closeDel(true);
$("#delyes").onclick = () => {
  const n = delP.title;
  items = items.filter((i) => i.id !== delP.id);
  delP = null;
  closeDel(false);
  rows();
  setListNotice("notice.deleted", { title: n });
  $("#new").focus();
};
$("#dlgdel").onclick = (e) => {
  if (e.target.id === "dlgdel") closeDel(true);
};
$("#dlgdel").onkeydown = (e) => {
  if (e.key === "Escape") closeDel(true);
  if (e.key === "Tab") {
    const a = $("#delno"),
      z = $("#delyes");
    if (e.shiftKey && document.activeElement === a) {
      e.preventDefault();
      z.focus();
    } else if (!e.shiftKey && document.activeElement === z) {
      e.preventDefault();
      a.focus();
    }
  }
};
window.addEventListener("beforeunload", (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
});
$("#save").onclick = () => {
  const p = read(),
    er = validate(p);
  if (er) {
    msg(er, "e");
    return;
  }
  if (editId) {
    items = items.map((i) => {
      if (i.id !== editId) return i;
      const ch = diff(i, p);
      return {
        ...p,
        id: editId,
        cr: i.cr,
        hist: ch.length ? [...i.hist, { t: fmt(new Date()), u: USER, a: "แก้ไข", ch }] : i.hist,
      };
    });
  } else {
    p.id = nid++;
    p.cr = fmt(new Date());
    p.hist = [{ t: p.cr, u: USER, a: "สร้าง", ch: [] }];
    items.push(p);
    editId = p.id;
    $("#ft").textContent = t("form.edit");
  }
  msg("notice.saved", "o");
  dirty = false;
  rows();
  hist();
};
$("#rows").onclick = (e) => {
  const target = e.target;
  setListNotice("");
  if (target.dataset.e) {
    const p = items.find((i) => i.id == target.dataset.e);
    editId = p.id;
    $("#ft").textContent = t("form.edit");
    fill(p);
    msg("");
    view("edit");
  }
  if (target.dataset.c) {
    const p = items.find((i) => i.id == target.dataset.c);
    items.push({
      ...p,
      id: nid++,
      cr: fmt(new Date()),
      title: `${p.title} ${t("copy.suffix")}`,
      pub: false,
      hist: [{ t: fmt(new Date()), u: USER, a: `สร้าง (ทำสำเนาจาก "${p.title}")`, ch: [] }],
    });
    rows();
  }
  if (target.dataset.d) {
    const p = items.find((i) => i.id == target.dataset.d);
    if (st(p) === "Active") {
      setListNotice("notice.activeDelete", {}, "e");
      return;
    }
    askDel(p);
  }
  if (target.dataset.pub) {
    const p = items.find((i) => i.id == target.dataset.pub);
    p.pub = target.checked;
    rows();
  }
};
["fq", "fs", "fd1", "fd2"].forEach((id) =>
  $("#" + id).addEventListener("input", () => {
    pg = 1;
    rows();
  }),
);
$("#pgn").onclick = (e) => {
  const b = e.target.closest("button[data-p]");
  if (!b || b.disabled) return;
  pg = +b.dataset.p;
  rows();
};
$("#ps").onchange = (e) => {
  ps = +e.target.value;
  pg = 1;
  rows();
};
$("#fclr").onclick = () => {
  ["fq", "fs", "fd1", "fd2"].forEach((id) => {
    $("#" + id).value = "";
  });
  pg = 1;
  rows();
};
function updatePopupLabels(frame) {
  frame.querySelectorAll(".x").forEach((button) => {
    button.setAttribute("aria-label", t("popup.close"));
  });
  frame.querySelectorAll(".nm").forEach((label) => {
    label.lastChild.textContent = t("popup.noToday");
  });
  frame.querySelectorAll(".dt").forEach((button) => {
    button.setAttribute("aria-label", t("popup.slide", { number: +button.dataset.k + 1 }));
  });
}
function changeLanguage(language) {
  setLanguage(language);
  applyLanguage();
  populatePages();
  rows();
  $("#ft").textContent = editId ? t("form.edit") : t("form.new");
  hist();
  if (!$("#vedit").hidden) pv();
  const homeText = $("#sfr .mock p");
  if (homeText) homeText.textContent = t("site.homeContent");
  updatePopupLabels($("#sfr"));
  if (messageState) msg(messageState.key, messageState.type);
  renderDeleteText();
  if (toastState && !$("#toast").hidden) {
    $("#toast").textContent = t(toastState.key, toastState.params);
  }
}
$("#lang-th").onclick = () => changeLanguage("th");
$("#lang-en").onclick = () => changeLanguage("en");
applyLanguage();
rows();
fill(blank());
