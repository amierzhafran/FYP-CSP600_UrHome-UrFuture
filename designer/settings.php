<?php
require_once __DIR__ . '/../includes/session.php';
urh_require(['designer'], '../');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Settings | Designer Studio | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="designer" data-urh-require="designer" data-dash-page="settings" data-dash-title="Settings">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Designer navigation"></aside>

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
                  <div><strong>New assignments</strong><small>When the admin team assigns a design to you.</small></div>
                  <label class="adm-switch"><input type="checkbox" name="notifyStatus"><span class="adm-switch-track"></span><span class="sr-only">New assignments</span></label>
                </div>
                <div class="dash-setting">
                  <div><strong>Buyer revisions and replies</strong><small>When a buyer uploads a new version or answers your feedback.</small></div>
                  <label class="adm-switch"><input type="checkbox" name="notifyFeedback"><span class="adm-switch-track"></span><span class="sr-only">Buyer revisions and replies</span></label>
                </div>
                <div class="dash-setting">
                  <div><strong>Weekly summary</strong><small>A Monday email with the requests still waiting for you.</small></div>
                  <label class="adm-switch"><input type="checkbox" name="notifyPromo"><span class="adm-switch-track"></span><span class="sr-only">Weekly summary</span></label>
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
      var start = URH.currentDesigner();
      if (!start) return;
      var id = start.designerID;
      function current() { return URH_DB.getDesigner(id); }

      document.getElementById("sEmail").textContent = start.designerEmail;
      if (URH.isPreview()) document.getElementById("logoutBtn").hidden = true; // would end the admin session

      /* ------------------------------------------------------------ notifications (saved on change) */
      var prefsForm = document.getElementById("prefsForm");
      var prefs = URH_DB.prefs("designer", id);
      prefsForm.querySelectorAll("input[type=checkbox]").forEach(function (box) {
        box.checked = !!prefs[box.name];
        box.addEventListener("change", function () {
          if (URHDash.blockedInPreview()) { box.checked = !box.checked; return; }
          prefs[box.name] = box.checked;
          URH_DB.savePrefs("designer", id, prefs);
          URHDash.toast("Notification settings saved.");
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
        else if (!URH_API.verify("designer", current().designerID, cur.value)) ok = URHDash.fieldError(cur, "Your current password is incorrect.");
        if (pwNew.value.length < 8) ok = URHDash.fieldError(pwNew, "Use at least 8 characters.");
        else if (!/[A-Za-z]/.test(pwNew.value) || !/\d/.test(pwNew.value)) ok = URHDash.fieldError(pwNew, "Include both letters and numbers.");
        else if (pwNew.value === cur.value) ok = URHDash.fieldError(pwNew, "Choose a password different from your current one.");
        if (!conf.value) ok = URHDash.fieldError(conf, "Type the new password again.");
        else if (conf.value !== pwNew.value) ok = URHDash.fieldError(conf, "The passwords don't match.");
        if (!ok || URHDash.blockedInPreview()) return;
        URH_DB.update("DESIGNER", "designerID", id, { designerPassword: pwNew.value });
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
