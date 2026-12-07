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
  <title>Floorly by UrHome UrFuture — Design your dream home online</title>
  <meta name="description" content="Draw a floor plan, start from ready-made templates and see your home in 3D — free, right in your browser.">
  <link rel="icon" type="image/svg+xml" href="favicon.svg?v=2">
  <link rel="icon" href="favicon.ico?v=2" sizes="any">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap">
  <link rel="stylesheet" href="<?= fl_v('css/styles.css') ?>">
</head>
<body class="site fl-home">
  <header class="site-header">
    <div class="wrap header-row">
      <a href="index.php" class="logo" aria-label="Floorly by UrHome UrFuture home"><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M16 3 3 13v16h26V13Z" fill="var(--primary)"/><path d="M9 29V17h8v12M17 21h6v8" fill="none" stroke="var(--primary-foreground)" stroke-width="2.2" stroke-linejoin="round"/></svg><span class="logo-text">Floorly <small class="urh-by">by UrHome UrFuture</small></span></a>
      <nav class="site-nav"><a href="#templates">Templates</a><a href="#how">How it works</a></nav>
      <a href="editor.php?start=build" class="btn-primary pill-lg ml-auto">Start a project</a>
    </div>
  </header>

  <main>
    <!-- Everything you need on the first screen: what Floorly is, how it works, and where to start -->
    <section class="wrap fl-hero">
      <div class="fl-hero-copy rise">
        <span class="fl-eyebrow">Free · 2D + 3D · Right in your browser</span>
        <h1>Design your dream <span class="squiggle">home</span></h1>
        <p>Draw a floor plan, start from a template and see it in 3D. When you are happy with it, send it to an UrHome designer for review.</p>
        <div class="fl-cta">
          <a href="editor.php?start=build" class="btn-primary pill-xl">Start a project</a>
          <a href="#templates" class="btn-line pill">Browse templates</a>
        </div>
        <ol class="fl-steps" id="how" aria-label="How it works">
          <li><b>1</b><span><strong>Pick a template or start blank</strong><small>Choose a ready layout or open a clean grid.</small></span></li>
          <li><b>2</b><span><strong>Draw your rooms</strong><small>Add walls, doors and windows. Drag to resize.</small></span></li>
          <li><b>3</b><span><strong>See it in 3D and send it</strong><small>Check every side, then send it to a designer.</small></span></li>
        </ol>
      </div>

      <div class="fl-actions" aria-label="Ways to start">
        <a class="fl-card" href="editor.php?start=build"><p>Create a floor plan<small>Draw walls on a measured grid</small></p><img src="assets/card-floor-plan.jpg" alt="" width="768" height="960"></a>
        <a class="fl-card" href="editor.php?start=furnish"><p>Design your room<small>Add furniture and floors</small></p><img src="assets/card-room.jpg" alt="" width="768" height="960"></a>
        <a class="fl-card" href="editor.php?start=templates"><p>Start from a template<small>Ready-made layouts</small></p><div class="fl-thumbs" id="heroThumbs"></div></a>
        <a class="fl-card" href="editor.php?start=build"><p>See it in 3D<small>Switch views with one click</small></p><img src="assets/feature-3d-apartment.jpg" alt="" width="768" height="960" class="cover" loading="lazy"></a>
      </div>
    </section>

    <!-- Templates in one row that scrolls sideways, instead of a long grid -->
    <section id="templates" class="fl-tpl"><div class="wrap">
      <div class="fl-tpl-head">
        <div><h2>Start from a template</h2><p><span id="tplCount">7</span> ready-made layouts. Open one and make it yours.</p></div>
        <div class="fl-arrows">
          <button class="round-btn" id="tplPrev" aria-label="Scroll templates left">←</button>
          <button class="round-btn" id="tplNext" aria-label="Scroll templates right">→</button>
          <a href="editor.php?start=templates" class="btn-line pill">Browse all</a>
        </div>
      </div>
      <div class="fl-tpl-row" id="tplCards"></div>
    </div></section>
  </main>

  <footer class="site-footer"><div class="wrap footer-row">
    <a href="index.php" class="logo"><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M16 3 3 13v16h26V13Z" fill="var(--primary)"/><path d="M9 29V17h8v12M17 21h6v8" fill="none" stroke="var(--primary-foreground)" stroke-width="2.2" stroke-linejoin="round"/></svg><span class="logo-text">Floorly <small class="urh-by">by UrHome UrFuture</small></span></a>
    <nav><a href="#templates">Templates</a><a href="#how">How it works</a><a href="editor.php?start=build">Open the editor</a></nav>
    <p>© <span id="year"><?= date('Y') ?></span> Floorly by UrHome UrFuture</p></div></footer>
  <script src="<?= fl_v('js/landing.bundle.js') ?>"></script>
  <script src="<?= fl_v('js/urhome-bridge.js') ?>"></script>
</body>
</html>
