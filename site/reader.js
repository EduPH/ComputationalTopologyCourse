/*
 * Reading view for the course. It loads a Markdown file of this repository,
 * renders it (text, math, code, diagrams) and rewrites its links so that
 * navigation stays inside the site. There is no build step: the Markdown
 * files remain the single source, and they still read normally on GitHub.
 *
 *   index.html                    -> README.md
 *   index.html?p=course/mapper.md -> that page
 */
(() => {
  "use strict";

  const DEFAULT_REPO = "EduPH/ComputationalTopologyCourse";
  const BRANCH = "main";
  const host = location.hostname.match(/^([^.]+)\.github\.io$/);
  const firstSeg = location.pathname.split("/").filter(Boolean)[0];
  const REPO = host && firstSeg && !firstSeg.endsWith(".html") ? `${host[1]}/${firstSeg}` : DEFAULT_REPO;
  const GITHUB = `https://github.com/${REPO}`;

  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const page = (params.get("p") || "README.md").replace(/^\/+/, "");

  // ---------- helpers ----------
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = (text) => text.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").replace(/ /g, "-");

  // Resolve a relative link the way GitHub does, from blob/<branch>/<page>.
  function resolveLink(href) {
    // absolute links to this site (used in the README so they also work on GitHub) stay inside it
    const [owner, name] = REPO.split("/");
    const own = `https://${owner.toLowerCase()}.github.io/${name}/`;
    if (href.toLowerCase().startsWith(own.toLowerCase())) return { url: href.slice(own.length) || "./", external: false };
    if (/^(https?:|mailto:|#)/.test(href)) return { url: href, external: !href.startsWith("#") };
    const [path, hash] = href.split("#");
    const parts = ["blob", BRANCH, ...page.split("/").slice(0, -1)];
    for (const seg of path.split("/")) {
      if (seg === "..") parts.pop(); else if (seg && seg !== ".") parts.push(seg);
    }
    const inRepo = parts[0] === "blob" && parts[1] === BRANCH;
    const rel = parts.slice(2).join("/");
    const h = hash ? `#${hash}` : "";
    if (inRepo && /\.md$/i.test(rel)) return { url: `?p=${rel}${h}`, external: false };
    if (inRepo) return { url: `${GITHUB}/blob/${BRANCH}/${rel}${h}`, external: true };
    return { url: `${GITHUB}/${parts.join("/")}${h}`, external: true };
  }

  // Pull math out before Markdown parsing, so that underscores and backslashes survive.
  function extractMath(md) {
    const store = [];
    const keep = (tex, display) => { store.push({ tex, display }); return `\u0000M${store.length - 1}\u0000`; };
    const out = md.split(/(```[\s\S]*?```|`[^`\n]*`)/g).map((chunk, i) => {
      if (i % 2) return chunk;                                   // code: leave untouched
      return chunk
        .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => keep(t, true))
        .replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (_, t) => keep(t, false));
    }).join("");
    return { text: out, store };
  }
  function restoreMath(html, store) {
    return html.replace(/\u0000M(\d+)\u0000/g, (_, i) => {
      const { tex, display } = store[+i];
      try {
        return katex.renderToString(tex.replace(/^\s*>\s?/gm, ""), { displayMode: display, throwOnError: false });
      } catch (e) { return esc(tex); }
    });
  }

  async function fetchText(path) {
    const r = await fetch(path, { cache: "no-cache" });
    if (!r.ok) throw new Error(`${r.status}`);
    const t = await r.text();
    if (/^\s*<!doctype html/i.test(t)) throw new Error("not markdown");
    return t;
  }

  // ---------- page ----------
  async function renderPage() {
    const article = $("content");
    let md;
    try {
      if (!/^[\w./-]+\.md$/i.test(page) || page.includes("..")) throw new Error("bad path");
      md = await fetchText(page);
    } catch (e) {
      article.innerHTML = `<h1>Page not found</h1><p>There is no page at <code>${esc(page)}</code>. Go back to the <a href="./">start page</a>.</p>`;
      return;
    }

    const { text, store } = extractMath(md);
    marked.setOptions({ gfm: true });
    article.innerHTML = restoreMath(marked.parse(text), store);

    // title
    const h1 = article.querySelector("h1");
    if (h1) document.title = `${h1.textContent} · Computational Topology`;

    // headings: ids like GitHub's, plus a small anchor link
    const used = new Map();
    article.querySelectorAll("h1, h2, h3, h4").forEach((h) => {
      let id = slug(h.textContent);
      const n = used.get(id) || 0; used.set(id, n + 1);
      if (n) id += `-${n}`;
      h.id = id;
      if (h.tagName !== "H1") {
        const a = document.createElement("a");
        a.className = "anchor"; a.href = `#${id}`; a.textContent = "#"; a.setAttribute("aria-label", "Link to this section");
        h.appendChild(a);
      }
    });

    // links
    article.querySelectorAll("a[href]").forEach((a) => {
      if (a.classList.contains("anchor")) return;
      const { url, external } = resolveLink(a.getAttribute("href"));
      a.setAttribute("href", url);
      if (external) { a.target = "_blank"; a.rel = "noopener"; }
    });

    // the "Prerequisites / Level / Area / Status" block at the top of topic pages
    const first = article.querySelector("h1 + blockquote");
    if (first && /Prerequisites:/.test(first.textContent)) {
      first.classList.add("meta");
      first.innerHTML = first.innerHTML.replace(
        /(<strong>(?:Level|Area|Status):<\/strong>)\s*([a-z]+)/g, '$1 <span class="badge">$2</span>');
    }

    // tables scroll sideways on small screens
    article.querySelectorAll("table").forEach((t) => {
      const w = document.createElement("div"); w.className = "table-wrap";
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    });

    // code and diagrams
    const diagrams = [];
    article.querySelectorAll("pre > code").forEach((code) => {
      if (code.classList.contains("language-mermaid")) {
        const div = document.createElement("div");
        div.className = "mermaid"; div.textContent = code.textContent;
        code.parentNode.replaceWith(div); diagrams.push(div);
      } else if (window.hljs && /language-/.test(code.className)) {
        try { hljs.highlightElement(code); } catch (e) { /* leave plain */ }
      }
    });
    if (diagrams.length) loadMermaid(diagrams);

    buildToc(article);
    $("pagefoot").innerHTML =
      `<span>Content generated with AI assistance and reviewed over time. <a href="${GITHUB}/issues/new/choose" target="_blank" rel="noopener">Report a problem</a></span>` +
      `<a href="${GITHUB}/blob/${BRANCH}/${page}" target="_blank" rel="noopener">View this page on GitHub</a>`;

    if (location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el) el.scrollIntoView();
    }
  }

  const isDark = () => {
    const t = document.documentElement.getAttribute("data-theme");
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };

  function loadMermaid(nodes) {
    const sources = nodes.map((n) => n.textContent);
    const run = async () => {
      nodes.forEach((n, i) => { n.removeAttribute("data-processed"); n.textContent = sources[i]; });
      mermaid.initialize({ startOnLoad: false, theme: isDark() ? "dark" : "neutral", securityLevel: "strict" });
      try { await mermaid.run({ nodes }); } catch (e) { console.warn("diagram", e); }
    };
    if (window.mermaid) { run(); return; }
    const s = document.createElement("script");
    s.src = "site/vendor/mermaid.min.js?v=2"; s.onload = run;
    document.head.appendChild(s);
    document.addEventListener("themechange", run);
  }

  function buildToc(article) {
    const hs = [...article.querySelectorAll("h2, h3")];
    const toc = $("toc");
    if (hs.length < 3) { toc.innerHTML = ""; return; }
    toc.innerHTML = "<h4>On this page</h4>" + hs.map((h) =>
      `<a class="${h.tagName === "H3" ? "sub" : ""}" href="#${h.id}">${esc(h.firstChild ? h.textContent.replace(/#$/, "") : "")}</a>`).join("");
  }

  // ---------- sidebar ----------
  async function buildSidebar() {
    const nav = $("sidenav");
    const link = (p, label) => `<a href="${p === "README.md" ? "./" : `?p=${p}`}" class="${p === page ? "active" : ""}">${esc(label)}</a>`;
    let html = "<h4>Start</h4>" + link("README.md", "Home") + link("course/README.md", "Course overview") +
      link("course/notation.md", "Notation and conventions");
    try {
      const index = await fetchText("course/README.md");
      const sec = (index.match(/^## What the course is for\s*$([\s\S]*?)(?=^## )/m) || [, ""])[1];
      for (const row of sec.split("\n")) {
        const m = row.match(/^\|\s*\*\*(.+?)\*\*\s*\|[^|]*\|(.*)\|\s*$/);
        if (!m) continue;
        html += `<h4>${esc(m[1])}</h4>`;
        for (const l of m[2].matchAll(/\[([^\]]+)\]\(([^)]+\.md)\)/g)) html += link(`course/${l[2]}`, l[1]);
      }
    } catch (e) { /* the sidebar still has the fixed links */ }
    html += "<h4>More</h4>" + link("software/README.md", "Software catalogue") + link("literature/README.md", "Literature updates") +
      link("literature/mind-map.md", "Mind map of trends") + `<a href="map/">3D course map</a>` + link("CONTRIBUTING.md", "Contributing");
    nav.innerHTML = html;
    const active = nav.querySelector(".active");
    if (active) active.scrollIntoView({ block: "center" });
    document.querySelectorAll("#topnav a").forEach((a) => {
      const p = new URLSearchParams(a.search).get("p");
      if (p && page.split("/")[0] === p.split("/")[0]) a.classList.add("active");
    });
  }

  // ---------- theme and menu ----------
  function applyTheme() {
    $("hl-dark").disabled = !isDark();
    $("hl-light").disabled = isDark();
  }
  $("theme-btn").addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    applyTheme();
    document.dispatchEvent(new Event("themechange"));
  });
  $("menu-btn").addEventListener("click", () => document.body.classList.toggle("menu-open"));

  applyTheme();
  renderPage();
  buildSidebar();
})();
