<?php
require_once __DIR__ . '/../includes/session.php';
urh_require(['admin'], '../');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Settings | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,800;125,900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-dash-page="settings" data-dash-title="Settings">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-grid-2">
          <!-- Password -->
          <section class="adm-panel" aria-labelledby="pwHead">
            <div class="adm-panel-head">
              <div><h2 id="pwHead">Change Password</h2><p>Use at least 8 characters with letters and numbers.</p></div>
            </div>
            <form id="pwForm" novalidate>
              <div class="adm-form-grid">
                <div class="adm-field is-full">
                  <label for="pwCurrent">Current password <span class="req">*</span></label>
                  <div class="adm-input-wrap">
                    <input class="adm-input" id="pwCurrent" type="password" autocomplete="current-password">
                    <button type="button" class="adm-eye" data-adm-eye="pwCurrent" aria-label="Show password"><i class="far fa-eye-slash"></i></button>
                  </div>
                </div>
                <div class="adm-field">
                  <label for="pwNew">New password <span class="req">*</span></label>
                  <div class="adm-input-wrap">
                    <input class="adm-input" id="pwNew" type="password" autocomplete="new-password">
                    <button type="button" class="adm-eye" data-adm-eye="pwNew" aria-label="Show password"><i class="far fa-eye-slash"></i></button>
                  </div>
                  <div class="adm-strength" id="pwStrength" data-level="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
                  <span class="adm-hint" id="pwStrengthText">Password strength</span>
                </div>
                <div class="adm-field">
                  <label for="pwConfirm">Confirm new password <span class="req">*</span></label>
                  <div class="adm-input-wrap">
                    <input class="adm-input" id="pwConfirm" type="password" autocomplete="new-password">
                    <button type="button" class="adm-eye" data-adm-eye="pwConfirm" aria-label="Show password"><i class="far fa-eye-slash"></i></button>
                  </div>
                </div>
              </div>
              <div class="adm-form-actions">
                <button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-key"></i> Update password</button>
              </div>
            </form>
          </section>

          <div class="adm-stack">
            <!-- Notifications -->
            <section class="adm-panel" aria-labelledby="nHead">
              <div class="adm-panel-head">
                <div><h2 id="nHead">Notifications</h2><p>Choose what we email you about.</p></div>
              </div>
              <form id="prefsForm">
                <div class="dash-setting">
                  <div><strong>New bookings</strong><small>When a buyer submits a booking or a customized design.</small></div>
                  <label class="adm-switch"><input type="checkbox" name="notifyStatus"><span class="adm-switch-track"></span><span class="sr-only">New bookings</span></label>
                </div>
                <div class="dash-setting">
                  <div><strong>Designer reviews</strong><small>When a designer approves a design or asks the buyer for a revision.</small></div>
                  <label class="adm-switch"><input type="checkbox" name="notifyFeedback"><span class="adm-switch-track"></span><span class="sr-only">Designer reviews</span></label>
                </div>
                <div class="dash-setting">
                  <div><strong>Designer sign-ups</strong><small>When a new designer registers and needs verification.</small></div>
                  <label class="adm-switch"><input type="checkbox" name="notifyPromo"><span class="adm-switch-track"></span><span class="sr-only">Designer sign-ups</span></label>
                </div>
              </form>
            </section>

            <!-- Building cost rates for custom bungalows -->
            <section class="adm-panel" aria-labelledby="rateHead">
              <div class="adm-panel-head">
                <div><h2 id="rateHead">Building Cost Rate</h2><p>Used for the automatic cost estimate of customized bungalows. The rate is a full build package: materials (cement, sand, steel bars, bricks, timber, roof tiles and so on), labour and the contractor. Typical for Selangor: RM 180–250 per sq ft.</p></div>
              </div>
              <form id="rateForm" novalidate>
                <div class="adm-form-grid">
                  <div class="adm-field"><label for="rateMin">Lowest rate (RM per sq ft) <span class="req">*</span></label>
                    <input class="adm-input" id="rateMin" type="number" min="50" max="2000" step="10" inputmode="numeric"></div>
                  <div class="adm-field"><label for="rateMax">Highest rate (RM per sq ft) <span class="req">*</span></label>
                    <input class="adm-input" id="rateMax" type="number" min="50" max="2000" step="10" inputmode="numeric"></div>
                </div>
                <p class="adm-hint" id="rateExample" style="margin-top:8px"></p>
                <div id="ratePkg" style="margin-top:10px"></div>
                <div class="adm-form-actions"><button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> Save rates</button></div>
              </form>
            </section>

            <!-- Display -->
            <section class="adm-panel" aria-labelledby="dispHead">
              <div class="adm-panel-head">
                <div><h2 id="dispHead">Display</h2><p>How admin tables look on this account.</p></div>
              </div>
              <form id="displayForm">
                <div class="dash-setting">
                  <div><strong>Compact tables</strong><small>Tighter rows so more bookings and users fit on screen.</small></div>
                  <label class="adm-switch"><input type="checkbox" name="compactTables"><span class="adm-switch-track"></span><span class="sr-only">Compact tables</span></label>
                </div>
              </form>
            </section>

            <!-- Session -->
            <section class="adm-panel" aria-labelledby="sHead">
              <div class="adm-panel-head">
                <div><h2 id="sHead">Account</h2><p>Signed in as <strong id="sEmail"></strong></p></div>
              </div>
              <div class="dash-setting">
                <div><strong>Log out</strong><small>End your session on this device.</small></div>
                <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-urh-logout id="logoutBtn"><i class="fas fa-arrow-right-from-bracket"></i> Log out</button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  </div>

  <script src="../<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/dashboard-ui.js') ?>"></script>
  <script>
    document.addEventListener("dash:ready", function () {
      "use strict";
      var start = URH.currentAdmin();
      if (!start) return;
      var id = start.adminID;
      function current() { return URH_DB.getAdmin(id); }

      /* building cost rates: Head Admin and Customization Admins only */
      var sc = URHDash.scope || URH_DB.adminScope(URHDash.admin);
      if (!sc.canRates) { var rp = document.querySelector('[aria-labelledby="rateHead"]'); if (rp) rp.remove(); }
      else (function () {
        var rateForm = document.getElementById("rateForm");
        var rMin = document.getElementById("rateMin"), rMax = document.getElementById("rateMax");
        var rates = URH_DB.buildRates();
        rMin.value = rates.build_rate_min; rMax.value = rates.build_rate_max;
        function rateExample() {
          var lo = Number(rMin.value || 0), hi = Number(rMax.value || 0);
          document.getElementById("rateExample").textContent = lo ? "Example: a 3,000 sq ft bungalow = " + URH.formatRM(3000 * lo) + (hi > lo ? " – " + URH.formatRM(3000 * hi) : "") + ". New designs use the new rate; designs already sent keep theirs." : "";
          document.getElementById("ratePkg").innerHTML = lo ? URHDash.costPackageHtml(3000 * lo, 3000 * Math.max(lo, hi)) : "";
        }
        rateExample();
        [rMin, rMax].forEach(function (el) { el.addEventListener("input", rateExample); });
        rateForm.addEventListener("submit", function (e) {
          e.preventDefault();
          URHDash.clearErrors(rateForm);
          var lo = Number(rMin.value), hi = Number(rMax.value), ok = true;
          if (!rMin.value || lo < 50) ok = URHDash.fieldError(rMin, "Enter at least RM 50.");
          if (!rMax.value || hi < lo) ok = URHDash.fieldError(rMax, "The highest rate must be the same or more than the lowest.");
          if (!ok || URHDash.blockedInPreview()) return;
          var db = URH_DB.get();
          db.SETTINGS = Object.assign({}, db.SETTINGS, { build_rate_min: lo, build_rate_max: hi });
          URH_DB.save(db);
          URHDash.toast("Building cost rate saved: RM " + lo + (hi > lo ? "–" + hi : "") + " per sq ft.");
        });
      })();

      document.getElementById("sEmail").textContent = start.adminEmail;

      /* ------------------------------------------------------------ notifications (saved on change) */
      var prefs = URH_DB.prefs("admin", id);
      document.querySelectorAll("#prefsForm input[type=checkbox], #displayForm input[type=checkbox]").forEach(function (box) {
        box.checked = !!prefs[box.name];
        box.addEventListener("change", function () {
          prefs[box.name] = box.checked;
          URH_DB.savePrefs("admin", id, prefs);
          if (box.name === "compactTables") document.body.classList.toggle("dash-compact", box.checked);
          URHDash.toast(box.name === "compactTables" ? "Display setting saved." : "Notification settings saved.");
        });
      });

      /* ------------------------------------------------------------ password */
      var pForm = document.getElementById("pwForm");
      var pwNew = document.getElementById("pwNew");
      var meter = document.getElementById("pwStrength");
      var meterText = document.getElementById("pwStrengthText");
      pwNew.addEventListener("input", function () {
        var lvl = URHDash.strength(pwNew.value);
        meter.setAttribute("data-level", lvl);
        meterText.textContent = ["Password strength", "Weak", "Fair", "Good", "Strong"][lvl];
      });
      pForm.addEventListener("submit", function (e) {
        e.preventDefault();
        URHDash.clearErrors(pForm);
        var cur = pForm.querySelector("#pwCurrent"), conf = pForm.querySelector("#pwConfirm");
        var ok = true;
        if (!cur.value) ok = URHDash.fieldError(cur, "Enter your current password.");
        else if (!URH_API.verify("admin", current().adminID, cur.value)) ok = URHDash.fieldError(cur, "Your current password is incorrect.");
        if (pwNew.value.length < 8) ok = URHDash.fieldError(pwNew, "Use at least 8 characters.");
        else if (!/[A-Za-z]/.test(pwNew.value) || !/\d/.test(pwNew.value)) ok = URHDash.fieldError(pwNew, "Include both letters and numbers.");
        else if (pwNew.value === cur.value) ok = URHDash.fieldError(pwNew, "Choose a password different from your current one.");
        if (!conf.value) ok = URHDash.fieldError(conf, "Type the new password again.");
        else if (conf.value !== pwNew.value) ok = URHDash.fieldError(conf, "The passwords don't match.");
        if (!ok) return;
        URH_DB.update("ADMIN", "adminID", id, { adminPassword: pwNew.value });
        pForm.querySelectorAll("input").forEach(function (i) { i.value = ""; });
        meter.setAttribute("data-level", "0");
        meterText.textContent = "Password strength";
        URHDash.toast("Password updated. Use it next time you log in.");
      });

      URHDash.bindEyes(document);
    });
  </script>
</body>
</html>
