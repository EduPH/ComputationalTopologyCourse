/*
 * Course map: a 3D graph of the course, built at load time from the Markdown
 * files in this repository. Nothing here needs editing when pages are added:
 *  - topics come from the table in course/README.md
 *  - each topic's area, level, prerequisites, summary and related pages come
 *    from the topic page itself (see _templates/topic-page.md)
 *  - reading paths come from "Suggested reading paths" in course/README.md
 *  - weekly papers come from the weeks linked in literature/README.md
 */
(() => {
  "use strict";

  // Fallbacks used when the page is not served from GitHub Pages.
  const DEFAULT_REPO = "EduPH/ComputationalTopologyCourse";
  const BRANCH = "main";

  const AREAS = {
    foundations: { name: "Foundations", color: "#7aa2ff" },
    persistence: { name: "Persistence", color: "#c792ea" },
    data:        { name: "Data and tools", color: "#4fd1c5" },
    learning:    { name: "Learning and applications", color: "#f78c6c" },
    frontier:    { name: "Research frontier", color: "#ff5c8a" },
    other:       { name: "Other", color: "#a0a8b8" },
  };
  const PAPER_COLOR = "#f3d48b";
  const LEVEL_SIZE = { introductory: 6, intermediate: 9, advanced: 12 };

  // ---------- where are we? ----------
  function repoInfo() {
    const m = location.hostname.match(/^([^.]+)\.github\.io$/);
    if (m) {
      const repo = location.pathname.split("/").filter(Boolean)[0];
      if (repo && repo !== "map") return `${m[1]}/${repo}`;
    }
    return DEFAULT_REPO;
  }
  const REPO = repoInfo();
  // topic pages open in the site's reading view (../index.html)
  const pageUrl = (path) => `../?p=${path}`;
  const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`;

  // Fetch a repository file: first next to this page, then from GitHub.
  async function getFile(path) {
    for (const url of [`../${path}`, RAW + path]) {
      try {
        const r = await fetch(url, { cache: "no-cache" });
        if (r.ok) {
          const text = await r.text();
          if (!/^\s*<!doctype html/i.test(text)) return text;
        }
      } catch (e) { /* try the next source */ }
    }
    throw new Error(`Could not load ${path}`);
  }

  // ---------- tiny Markdown helpers ----------
  const resolve = (base, rel) => {
    const parts = base.split("/").slice(0, -1);
    for (const p of rel.split("/")) {
      if (p === "..") parts.pop(); else if (p && p !== ".") parts.push(p);
    }
    return parts.join("/");
  };
  const links = (text) => [...text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => ({ text: m[1], href: m[2] }));
  const stripCode = (md) => md.replace(/```[\s\S]*?```/g, "");
  const section = (md, heading) => {
    const re = new RegExp(`^##\\s+${heading}\\s*$([\\s\\S]*?)(?=^##\\s|(?![\\s\\S]))`, "m");
    const m = md.match(re);
    return m ? m[1] : "";
  };
  const field = (md, name) => {
    const m = md.match(new RegExp(`\\*\\*${name}:\\*\\*\\s*([^\\n]*)`));
    return m ? m[1].trim() : "";
  };
  const LATEX = { "\\beta": "β", "\\mathbb{F}": "𝔽", "\\mathbb{Z}": "ℤ", "\\mathbb{R}": "ℝ", "\\partial": "∂",
    "\\le": "≤", "\\ge": "≥", "\\infty": "∞", "\\varepsilon": "ε", "\\sigma": "σ", "\\chi": "χ", "\\lambda": "λ" };
  function plain(md) {
    let s = md.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*?([^*]+)\*\*?/g, "$1").replace(/`([^`]+)`/g, "$1");
    s = s.replace(/\$([^$]+)\$/g, (_, m) => {
      for (const [k, v] of Object.entries(LATEX)) m = m.split(k).join(v);
      return m.replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "").replace(/_/g, "").replace(/\^/g, "");
    });
    return s.replace(/\s+/g, " ").trim();
  }

  // ---------- build the graph from the repository ----------
  async function loadCourse() {
    const index = await getFile("course/README.md");
    const table = section(index, "All topics");
    const topicPaths = [...new Set(links(table).map((l) => resolve("course/README.md", l.href)))]
      .filter((p) => p.startsWith("course/") && p.endsWith(".md"));

    const nodes = [], linksOut = [];
    const pages = await Promise.all(topicPaths.map(async (p) => [p, stripCode(await getFile(p))]));
    const known = new Set(topicPaths);

    for (const [path, md] of pages) {
      const title = (md.match(/^#\s+(.+)$/m) || [, path])[1].trim();
      const area = (field(md, "Area").split(/[|\s]/)[0] || "other").toLowerCase();
      const level = (field(md, "Level").split(/[|\s]/)[0] || "introductory").toLowerCase();
      const summary = plain((section(md, "Summary").trim().split(/\n\s*\n/)[0]) || "");
      nodes.push({ id: path, kind: "topic", title, area: AREAS[area] ? area : "other", level,
        status: field(md, "Status"), summary, url: pageUrl(path) });

      for (const l of links(field(md, "Prerequisites"))) {
        const target = resolve(path, l.href.split("#")[0]);
        if (known.has(target)) linksOut.push({ source: target, target: path, type: "prereq" });
      }
      for (const l of links(section(md, "Related pages"))) {
        const target = resolve(path, l.href.split("#")[0]);
        if (known.has(target) && target !== path) linksOut.push({ source: path, target, type: "related" });
      }
    }

    // drop "related" links that duplicate a prerequisite link
    const key = (a, b) => [a, b].sort().join("|");
    const prereqKeys = new Set(linksOut.filter((l) => l.type === "prereq").map((l) => key(l.source, l.target)));
    const seen = new Set();
    const finalLinks = linksOut.filter((l) => {
      if (l.type === "prereq") return true;
      const k = key(l.source, l.target);
      if (prereqKeys.has(k) || seen.has(k)) return false;
      seen.add(k); return true;
    });

    // reading paths: "**Name.** [A](a.md) → [B](b.md) ..."
    const paths = [];
    for (const raw of section(index, "Suggested reading paths").split(/\n\s*\n/)) {
      const para = raw.trim();
      const m = para.match(/^\*\*(.+?)\.?\*\*/);
      if (!m) continue;
      const steps = links(para).map((l) => resolve("course/README.md", l.href.split("#")[0])).filter((p) => known.has(p));
      if (steps.length > 1) paths.push({ name: m[1].replace(/\.$/, ""), steps });
    }
    return { nodes, links: finalLinks, paths };
  }

  async function loadPapers(topicIds) {
    const index = await getFile("literature/README.md");
    const weeks = [...new Set(links(section(index, "Weekly updates")).map((l) => resolve("literature/README.md", l.href)))]
      .filter((p) => p.endsWith(".md"));
    const nodes = [], linksOut = [];
    for (const week of weeks) {
      let md;
      try { md = await getFile(week); } catch (e) { continue; }
      const weekName = (md.match(/^#\s+(.+)$/m) || [, week])[1];
      let theme = "";
      for (const block of md.split(/^(?=##+\s)/m)) {
        const h2 = block.match(/^##\s+(.+)$/m);
        if (h2 && !block.startsWith("###")) { theme = h2[1].trim(); continue; }
        const h3 = block.match(/^###\s+(.+)$/m);
        if (!h3) continue;
        const arxiv = links(block).find((l) => /arxiv\.org/.test(l.href));
        const id = `paper/${arxiv ? arxiv.text : h3[1]}`;
        const problem = field(block, "Problem solved");
        const why = field(block, "Why it matters");
        nodes.push({ id, kind: "paper", title: h3[1].trim(), theme, week: weekName,
          summary: plain(problem), why: plain(why), url: arxiv ? arxiv.href : pageUrl(week) });
        for (const l of links(field(block, "Course link"))) {
          const target = resolve(week, l.href.split("#")[0]);
          if (topicIds.has(target)) linksOut.push({ source: id, target, type: "paper" });
        }
      }
    }
    return { nodes, links: linksOut };
  }

  // ---------- rendering ----------
  const $ = (id) => document.getElementById(id);
  let Graph, course, papers = { nodes: [], links: [] };
  let selected = null, activePath = null;
  let highlightNodes = new Set(), highlightLinks = new Set();
  const labelEls = new Map();
  let fitted = false;   // zoom to fit once after each layout

  const nodeColor = (n) => n.kind === "paper" ? PAPER_COLOR : AREAS[n.area].color;
  const isDim = (n) => highlightNodes.size > 0 && !highlightNodes.has(n.id);
  const linkId = (l) => `${l.source.id || l.source}->${l.target.id || l.target}`;

  function currentData() {
    const showRelated = $("toggle-related").checked;
    const showPapers = $("toggle-papers").checked;
    const nodes = course.nodes.concat(showPapers ? papers.nodes : []);
    const links = course.links.filter((l) => showRelated || l.type === "prereq")
      .concat(showPapers ? papers.links : []);
    // copy links so the force engine can replace ids with objects freely
    return { nodes, links: links.map((l) => ({ ...l, source: l.source.id || l.source, target: l.target.id || l.target })) };
  }

  function refresh() {
    Graph.nodeColor(Graph.nodeColor()).linkColor(Graph.linkColor())
      .linkWidth(Graph.linkWidth()).linkDirectionalParticles(Graph.linkDirectionalParticles());
    for (const [id, el] of labelEls) el.classList.toggle("dim", highlightNodes.size > 0 && !highlightNodes.has(id));
  }

  function setHighlight(nodeIds, linkIds) {
    highlightNodes = new Set(nodeIds);
    highlightLinks = new Set(linkIds);
    refresh();
  }

  function focusNode(node) {
    if (!node || node.x === undefined) return;
    selected = node;
    activePath = null;
    document.querySelectorAll("#paths li").forEach((li) => li.classList.remove("active"));
    const { links } = Graph.graphData();
    const neigh = new Set([node.id]), ls = [];
    for (const l of links) {
      if (l.source.id === node.id || l.target.id === node.id) {
        neigh.add(l.source.id); neigh.add(l.target.id); ls.push(linkId(l));
      }
    }
    setHighlight(neigh, ls);
    const dist = 170, r = Math.hypot(node.x, node.y, node.z) || 1;
    const ratio = 1 + dist / r;
    Graph.cameraPosition({ x: node.x * ratio, y: node.y * ratio, z: node.z * ratio }, node, 1200);
    showDetails(node);
    history.replaceState(null, "", `#${encodeURIComponent(node.id)}`);
  }

  function chips(container, title, items) {
    container.innerHTML = "";
    if (!items.length) return;
    const h = document.createElement("h3"); h.textContent = title; container.appendChild(h);
    const box = document.createElement("div"); box.className = "chips";
    for (const n of items) {
      const c = document.createElement("span");
      c.className = "chip"; c.textContent = n.title; c.style.borderColor = nodeColor(n) + "88";
      c.addEventListener("click", () => focusNode(n));
      box.appendChild(c);
    }
    container.appendChild(box);
  }

  function showDetails(node) {
    const { nodes, links } = Graph.graphData();
    const byId = new Map(nodes.map((n) => [n.id, n]));
    $("details").hidden = false;
    const kind = $("d-kind");
    $("d-title").textContent = node.title;
    if (node.kind === "topic") {
      kind.textContent = AREAS[node.area].name; kind.style.color = AREAS[node.area].color;
      $("d-meta").textContent = [node.level, node.status].filter(Boolean).join(" · ");
      $("d-summary").textContent = node.summary;
      const pre = links.filter((l) => l.type === "prereq" && l.target.id === node.id).map((l) => byId.get(l.source.id));
      const next = links.filter((l) => l.type === "prereq" && l.source.id === node.id).map((l) => byId.get(l.target.id));
      const ps = links.filter((l) => l.type === "paper" && l.target.id === node.id).map((l) => byId.get(l.source.id));
      chips($("d-prereqs"), "Prerequisites", pre.filter(Boolean));
      chips($("d-next"), "Leads to", next.filter(Boolean).concat(ps.filter(Boolean)));
      $("d-open").textContent = "Open page ↗";
    } else {
      kind.textContent = `Paper · ${node.theme}`; kind.style.color = PAPER_COLOR;
      $("d-meta").textContent = node.week;
      $("d-summary").textContent = [node.summary, node.why].filter(Boolean).join(" ");
      const topics = links.filter((l) => l.source.id === node.id).map((l) => byId.get(l.target.id));
      chips($("d-prereqs"), "Builds on", topics.filter(Boolean));
      $("d-next").innerHTML = "";
      $("d-open").textContent = "Open on arXiv ↗";
    }
    $("d-open").href = node.url;
  }

  function clearSelection() {
    selected = null; activePath = null;
    $("details").hidden = true;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    document.querySelectorAll("#paths li").forEach((li) => li.classList.remove("active"));
    setHighlight([], []);
  }

  function showPath(p, li) {
    if (activePath === p) { clearSelection(); return; }
    clearSelection();
    activePath = p;
    li.classList.add("active");
    const { links } = Graph.graphData();
    const wanted = new Set();
    for (let i = 0; i + 1 < p.steps.length; i++) wanted.add(`${p.steps[i]}|${p.steps[i + 1]}`);
    const ls = links.filter((l) => wanted.has(`${l.source.id}|${l.target.id}`) || wanted.has(`${l.target.id}|${l.source.id}`)).map(linkId);
    setHighlight(p.steps, ls);
  }

  function buildLabels() {
    const box = $("labels");
    box.innerHTML = ""; labelEls.clear();
    for (const n of Graph.graphData().nodes) {
      const el = document.createElement("div");
      el.className = "label" + (n.kind === "paper" ? " paper" : "");
      el.textContent = n.kind === "paper" && n.title.length > 40 ? n.title.slice(0, 38) + "…" : n.title;
      box.appendChild(el); labelEls.set(n.id, el);
    }
    refresh();
  }

  function updateLabels() {
    const show = $("toggle-labels").checked;
    $("labels").style.display = show ? "" : "none";
    if (!show) return;
    for (const n of Graph.graphData().nodes) {
      const el = labelEls.get(n.id);
      if (!el || n.x === undefined) continue;
      const { x, y } = Graph.graph2ScreenCoords(n.x, n.y, n.z);
      el.style.left = `${x}px`; el.style.top = `${y}px`;
    }
    requestAnimationFrame(updateLabels);
  }

  function setupUI() {
    const legend = $("legend");
    const used = new Set(course.nodes.map((n) => n.area));
    for (const [k, a] of Object.entries(AREAS)) {
      if (!used.has(k)) continue;
      const li = document.createElement("li");
      li.innerHTML = `<span class="swatch" style="background:${a.color}"></span>`;
      li.appendChild(document.createTextNode(a.name));
      li.addEventListener("click", () => {
        clearSelection();
        setHighlight(course.nodes.filter((n) => n.area === k).map((n) => n.id), []);
      });
      legend.appendChild(li);
    }
    const paperLi = document.createElement("li");
    paperLi.innerHTML = `<span class="swatch" style="background:${PAPER_COLOR}"></span>`;
    paperLi.appendChild(document.createTextNode("Weekly papers"));
    paperLi.addEventListener("click", () => { $("toggle-papers").checked = true; $("toggle-papers").dispatchEvent(new Event("change")); });
    legend.appendChild(paperLi);

    for (const p of course.paths) {
      const li = document.createElement("li");
      li.textContent = p.name;
      li.title = p.steps.map((s) => course.nodes.find((n) => n.id === s).title).join(" → ");
      li.addEventListener("click", () => showPath(p, li));
      $("paths").appendChild(li);
    }

    for (const id of ["toggle-related", "toggle-papers"]) {
      $(id).addEventListener("change", async () => {
        if (id === "toggle-papers" && $(id).checked && !papers.nodes.length) {
          $("status").textContent = "Loading weekly papers…";
          try { papers = await loadPapers(new Set(course.nodes.map((n) => n.id))); }
          catch (e) { $("status").textContent = "Could not load the weekly papers."; return; }
          $("status").textContent = "";
        }
        clearSelection();
        fitted = false;
        Graph.graphData(currentData());
        buildLabels();
      });
    }
    $("toggle-labels").addEventListener("change", () => { if ($("toggle-labels").checked) updateLabels(); else $("labels").style.display = "none"; });
    $("close-details").addEventListener("click", clearSelection);

    // search
    const search = $("search"), results = $("search-results");
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      results.innerHTML = "";
      if (!q) return;
      const pool = course.nodes.concat(papers.nodes);
      for (const n of pool.filter((n) => n.title.toLowerCase().includes(q)).slice(0, 8)) {
        const li = document.createElement("li");
        li.textContent = n.title;
        li.style.borderLeft = `3px solid ${nodeColor(n)}`;
        li.addEventListener("click", async () => {
          if (n.kind === "paper" && !$("toggle-papers").checked) {
            $("toggle-papers").checked = true; Graph.graphData(currentData()); buildLabels();
            await new Promise((r) => setTimeout(r, 1500));
          }
          results.innerHTML = ""; search.value = "";
          focusNode(Graph.graphData().nodes.find((m) => m.id === n.id));
        });
        results.appendChild(li);
      }
    });
    search.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && results.firstChild) results.firstChild.click();
      if (e.key === "Escape") { results.innerHTML = ""; search.blur(); }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") clearSelection(); });
  }

  async function main() {
    try {
      course = await loadCourse();
    } catch (e) {
      $("status").textContent = "Could not load the course files. Serve the repository over HTTP (for example with `python -m http.server`) or open the GitHub Pages site.";
      console.error(e);
      return;
    }
    $("status").textContent = "";

    Graph = ForceGraph3D()($("graph"))
      .backgroundColor("#0b0f1a")
      .showNavInfo(false)
      .nodeId("id")
      .nodeLabel((n) => `<b>${n.title}</b>`)
      .nodeVal((n) => n.kind === "paper" ? 1.5 : (LEVEL_SIZE[n.level] || 6))
      .nodeColor((n) => isDim(n) ? "#2a3142" : nodeColor(n))
      .nodeOpacity(0.95)
      .linkOpacity(0.6)
      .nodeResolution(24)
      .linkColor((l) => {
        if (highlightLinks.has(linkId(l))) return "#ffffff";
        if (highlightNodes.size) return "rgba(255,255,255,0.04)";
        return l.type === "prereq" ? "rgba(200,210,255,0.45)" : l.type === "paper" ? "rgba(243,212,139,0.35)" : "rgba(200,210,255,0.12)";
      })
      .linkWidth((l) => highlightLinks.has(linkId(l)) ? 1.6 : l.type === "prereq" ? 0.6 : 0.2)
      .linkDirectionalArrowLength((l) => l.type === "prereq" ? 3.5 : 0)
      .linkDirectionalArrowRelPos(1)
      .linkDirectionalParticles((l) => highlightLinks.has(linkId(l)) ? 4 : 0)
      .linkDirectionalParticleWidth(2)
      .linkDirectionalParticleSpeed(0.006)
      .onNodeClick(focusNode)
      .onBackgroundClick(clearSelection)
      .cooldownTime(8000)
      .graphData(currentData());

    Graph.onEngineStop(() => { if (!fitted && !selected) { fitted = true; Graph.zoomToFit(800, 60); } });

    Graph.d3Force("link").distance((l) => l.type === "paper" ? 25 : l.type === "prereq" ? 45 : 70);
    Graph.d3Force("charge").strength(-160);

    setupUI();
    buildLabels();
    updateLabels();
    window.courseMap = { Graph, course, focus: (id) => focusNode(Graph.graphData().nodes.find((n) => n.id === id)) };

    // deep links: map/#course/mapper.md opens the map focused on that page
    const target = decodeURIComponent(location.hash.slice(1));
    if (target) setTimeout(() => window.courseMap.focus(target), 2500);

    const handleResize = () => Graph.width(innerWidth).height(innerHeight);
    addEventListener("resize", handleResize);
  }

  main();
})();
