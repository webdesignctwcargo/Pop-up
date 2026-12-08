import { esc } from "../lib/utils.js";
import { t } from "../lib/i18n.js";

export const mediaHTML = (p) => {
  if (p.src)
    return p.mt === "video"
      ? `<video src="${esc(p.src)}" autoplay muted loop playsinline controls></video>`
      : `<img src="${esc(p.src)}" alt="${esc(p.alt)}">`;
  return `<div class="smp k-${p.kind} ${p.mt}" role="img" aria-label="${esc(p.alt)}"><span>${p.mt === "video" ? "▶" : "🎁"}</span><b>${esc(p.title)}</b>${p.mt === "gif" ? "<i>GIF</i>" : ""}${p.mt === "video" ? "<em></em>" : ""}</div>`;
};
export const lnk = (p) => (p.lt === "internal" ? p.page : p.lt === "external" ? p.url : "");
export const puHTML = (p) =>
  `<div class="ov" role="dialog" aria-modal="true" aria-label="${esc(p.title)}"><div class="pu${p.bg === "transparent" ? " no-bg" : ""}"><button class="x" aria-label="${esc(t("popup.close"))}">×</button><div class="m">${lnk(p) ? `<a class="lk" href="${esc(lnk(p))}" ${p.lt === "internal" ? `data-int="${esc(p.page)}"` : `target="_blank" rel="noopener noreferrer"`}>${mediaHTML(p)}</a>` : mediaHTML(p)}</div>${p.nm ? `<label class="nm"><input type="checkbox" class="dn">${esc(t("popup.noToday"))}</label>` : ""}</div></div>`;
