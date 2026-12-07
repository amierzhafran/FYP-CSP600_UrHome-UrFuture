<?php
require_once __DIR__ . '/../includes/session.php';
/* Same file with ?v=<last change time>, so the browser always loads the newest CSS / JS */
function fl_v($path) { return substr(urh_v('floorly/' . $path), strlen('floorly/')); }
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Floor Plan Editor — Floorly by UrHome UrFuture</title>
  <meta name="description" content="Draw rooms, walls, doors and windows, start from templates and preview your home in 3D.">
  <link rel="icon" type="image/svg+xml" href="favicon.svg?v=2">
  <link rel="icon" href="favicon.ico?v=2" sizes="any">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap">
  <link rel="stylesheet" href="<?= fl_v('css/styles.css') ?>">
</head>
<body class="editor-page">
  <div class="app">
    <header class="topbar">
      <a href="index.php" class="logo" aria-label="Floorly by UrHome UrFuture home">
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M16 3 3 13v16h26V13Z" fill="var(--primary)"/><path d="M9 29V17h8v12M17 21h6v8" fill="none" stroke="var(--primary-foreground)" stroke-width="2.2" stroke-linejoin="round"/></svg>
        <span class="logo-text">Floorly <small class="urh-by">by UrHome UrFuture</small></span>
      </a>
      <span class="vsep"></span>
      <input id="projectName" class="project-name" aria-label="Project name" value="My first project">
      <div class="row">
        <button id="undo" class="icon-btn" title="Undo (Ctrl+Z)" aria-label="Undo"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button>
        <button id="redo" class="icon-btn" title="Redo (Ctrl+Shift+Z)" aria-label="Redo"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/></svg></button>
      </div>
      <div class="mode-toggle" role="tablist" aria-label="View mode">
        <button data-mode="2d" role="tab" class="on">2D</button><button data-mode="3d" role="tab">3D</button>
      </div>
      <div class="right">
        <span class="saved"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Saved in this browser</span>
        <button id="newBtn" class="btn-pill"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/></svg> New</button>
      </div>
    </header>

    <div class="body">
      <nav id="toolbar" class="toolbar" aria-label="Editor tools"></nav>
      <aside id="panel" class="side-panel"></aside>

      <main class="stage">
        <div id="view2d" class="view">
          <svg id="plan" role="application" aria-label="Floor plan drawing area">
            <defs>
              <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 50 0 V 100 M 0 50 H 100" fill="none" stroke-width="1" vector-effect="non-scaling-stroke" style="stroke:var(--grid-minor)"/>
                <path d="M 0 0 V 100 M 0 0 H 100" fill="none" stroke-width="1" vector-effect="non-scaling-stroke" style="stroke:var(--grid-major)"/>
              </pattern>
              <pattern id="tex-wood" width="200" height="200" patternUnits="userSpaceOnUse"><image href="assets/tex-wood.jpg" width="200" height="200" preserveAspectRatio="none"/></pattern>
              <pattern id="tex-tile" width="120" height="120" patternUnits="userSpaceOnUse"><image href="assets/tex-tile.jpg" width="120" height="120" preserveAspectRatio="none"/></pattern>
            </defs>
            <g id="world"></g>
          </svg>
          <div id="keyBar" class="key-bar" aria-label="Keyboard shortcuts"></div>
          <div class="zoom-ctl">
            <button id="zoomOut" class="icon-btn" aria-label="Zoom out"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg></button>
            <span id="zoomPct" class="zoom-pct">60%</span>
            <button id="zoomIn" class="icon-btn" aria-label="Zoom in"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5v14"/></svg></button>
            <button id="keysBtn" class="icon-btn" aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg></button>
            <button id="zoomFit" class="icon-btn" aria-label="Fit plan to screen"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg></button>
          </div>
        </div>

        <div id="view3d" class="view three" hidden>
          <div id="threeHost" class="three-host"></div>
          <div id="isoEmpty" class="iso-empty" hidden><div><p class="empty-title">Nothing to show in 3D yet</p><p class="empty-sub">Open <b>Build</b> and draw some walls first, or pick a ready-made plan in <b>Templates</b>.</p></div></div>
          <div class="cam-seg" id="camSeg" role="tablist" aria-label="Camera">
            <button data-cam="orbit" class="on">Orbit</button><button data-cam="walk">Walk</button>
          </div>
          <div class="iso-controls" id="threeCtl">
            <button id="fullToggle" class="btn-text">Cut walls</button>
            <button id="threeFit" class="icon-btn" title="Reset view" aria-label="Reset view"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg></button>
            <button id="threeShot" class="icon-btn" title="Save picture (PNG)" aria-label="Save picture"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></button>
          </div>
          <div id="stick" class="stick" hidden><span></span></div>
          <p class="iso-hint" id="threeHint">Drag to rotate · Right-drag to move · Scroll to zoom</p>
        </div>

        <div id="levelBar" class="level-bar" aria-label="Levels and roof"></div>
        <div id="lotBadge" class="lot-badge" aria-live="polite"></div>
        <div id="hint" class="hint" hidden></div>
        <div id="empty" class="empty-card" hidden><p class="empty-title">Start your floor plan</p><p class="empty-sub">Open <b>Build</b> and choose <b>Draw Walls</b>, or start from a ready-made plan in <b>Templates</b>.</p></div>
        <div id="status" class="status"></div>
        <div id="props" class="props-wrap"></div>
      </main>
    </div>
  </div>
  <div id="toasts" class="toasts" aria-live="polite"></div>
  <script src="<?= fl_v('js/floorly-user.js') ?>"></script><!-- one saved house per account: runs before Floorly -->
  <script src="<?= fl_v('js/editor.bundle.js') ?>"></script>
  <script src="<?= fl_v('js/urhome-bridge.js') ?>"></script>
</body>
</html>
