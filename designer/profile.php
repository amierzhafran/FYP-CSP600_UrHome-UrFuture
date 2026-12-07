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
  <title>Profile | Designer Studio | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="designer" data-urh-require="designer" data-dash-page="profile" data-dash-title="My Profile">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Designer navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-profile-grid">

          <!-- Avatar / photo -->
          <aside class="adm-panel adm-avatar-card" aria-labelledby="pcName">
            <div class="adm-avatar-xl" id="pcAvatar">D</div>
            <h3 id="pcName">Designer</h3>
            <p id="pcEmail"></p>

            <label class="adm-drop" id="photoDrop" for="photoInput">
              <i class="fas fa-camera"></i>
              <strong>Upload a profile photo</strong>
              <small>Click or drag an image here. JPG/JPEG, PNG or WEBP, up to 10 MB.</small>
            </label>
            <input type="file" id="photoInput" accept="image/png,image/jpeg,image/webp,.jpg,.jpeg,.jfif" hidden>

            <div class="dash-drop-preview" id="photoPending" hidden>
              <img id="photoPendingImg" alt="New photo preview">
              <div><strong>New photo</strong><small>Check the preview, then save.</small></div>
            </div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
              <button type="button" class="urh-btn urh-btn--sm" id="savePhoto" hidden><i class="fas fa-floppy-disk"></i> Save photo</button>
              <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="cancelPhoto" hidden>Cancel</button>
              <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="removePhoto" hidden><i class="fas fa-trash"></i> Remove photo</button>
            </div>

            <dl class="adm-meta-list">
              <div><dt>Designer ID</dt><dd id="pcId">-</dd></div>
              <div><dt>Verification</dt><dd id="pcStatus">-</dd></div>
              <div><dt>Requests reviewed</dt><dd id="pcDone">0</dd></div>
              <div><dt>Joined</dt><dd id="pcJoined">-</dd></div>
            </dl>
          </aside>

          <div class="adm-stack">
            <section class="adm-panel" aria-labelledby="detailsHead">
              <div class="adm-panel-head">
                <div><h2 id="detailsHead">Profile Details</h2><p>Buyers see your name on their design feedback.</p></div>
              </div>
              <form id="detailsForm" novalidate>
                <div class="adm-form-grid">
                  <div class="adm-field is-full">
                    <label for="fName">Full name <span class="req">*</span></label>
                    <input class="adm-input" id="fName" autocomplete="name">
                  </div>
                  <div class="adm-field">
                    <label for="fEmail">Email <span class="req">*</span></label>
                    <input class="adm-input" id="fEmail" type="email" autocomplete="email">
                    <span class="adm-hint">You use this email to log in.</span>
                  </div>
                  <div class="adm-field">
                    <label for="fPhone">Phone number <span class="req">*</span></label>
                    <input class="adm-input" id="fPhone" autocomplete="tel" placeholder="e.g. 012-345 6789">
                  </div>
                </div>
                <div class="adm-form-actions">
                  <button type="reset" class="urh-btn urh-btn--ghost urh-btn--sm">Discard changes</button>
                  <button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> Save profile</button>
                </div>
              </form>
            </section>

            <section class="adm-panel" aria-labelledby="spHead">
              <div class="adm-panel-head">
                <div><h2 id="spHead">Specialty</h2><p>Confirmed by the admin team when they verified your account. Ask an admin to change it.</p></div>
              </div>
              <div class="adm-chips" id="spChips" style="gap:8px"></div>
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
      var esc = URH.escape;
      var pendingPhoto = "";

      function current() { return URH_DB.getDesigner(id); }
      function saveDesigner(changes) {
        if (URHDash.blockedInPreview()) return false;
        URH_DB.update("DESIGNER", "designerID", id, changes);
        URHDash.refreshShell();
        paintCard();
        return true;
      }

      function paintCard() {
        var d = current();
        var photo = pendingPhoto || d.uiPhoto;
        document.getElementById("pcAvatar").innerHTML = photo
          ? '<img src="' + esc(URHDash.asset(photo)) + '" alt="Profile photo of ' + esc(d.designerName) + '">'
          : esc(URHDash.initials(d.designerName));
        document.getElementById("pcName").textContent = d.designerName;
        document.getElementById("pcEmail").textContent = d.designerEmail;
        document.getElementById("pcId").textContent = d.designerID;
        document.getElementById("pcStatus").innerHTML = '<span class="' + URH.statusClass(d.designerStatus) + '">' + esc(d.designerStatus) + "</span>";
        document.getElementById("pcDone").textContent = URH_DB.customizationsForDesigner(id).filter(function (c) { return c.status === "Approved"; }).length;
        document.getElementById("pcJoined").textContent = d.uiJoined ? URH.formatDate(d.uiJoined) : "-";
        document.getElementById("spChips").innerHTML = (d.designerSpecialty || []).map(function (s) {
          return '<span class="adm-chip"><i class="fas fa-check"></i> ' + esc(s) + "</span>";
        }).join("") || '<span class="t-muted">No specialty set yet.</span>';
        var hasPending = !!pendingPhoto;
        document.getElementById("photoPending").hidden = !hasPending;
        document.getElementById("savePhoto").hidden = !hasPending;
        document.getElementById("cancelPhoto").hidden = !hasPending;
        document.getElementById("removePhoto").hidden = hasPending || !d.uiPhoto;
      }

      URHDash.bindPhotoDrop(document.getElementById("photoDrop"), document.getElementById("photoInput"), function (dataUrl) {
        pendingPhoto = dataUrl;
        document.getElementById("photoPendingImg").src = dataUrl;
        paintCard();
      });
      document.getElementById("savePhoto").addEventListener("click", function () {
        var photo = pendingPhoto;
        pendingPhoto = "";
        if (saveDesigner({ uiPhoto: photo })) URHDash.toast("Profile photo updated.");
        else paintCard();
      });
      document.getElementById("cancelPhoto").addEventListener("click", function () { pendingPhoto = ""; paintCard(); });
      document.getElementById("removePhoto").addEventListener("click", function () {
        if (saveDesigner({ uiPhoto: "" })) URHDash.toast("Profile photo removed.");
      });

      var form = document.getElementById("detailsForm");
      var F = { name: form.querySelector("#fName"), email: form.querySelector("#fEmail"), phone: form.querySelector("#fPhone") };
      function fill() {
        var d = current();
        F.name.value = d.designerName || "";
        F.email.value = d.designerEmail || "";
        F.phone.value = d.designerPhone || "";
      }
      form.addEventListener("reset", function (e) { e.preventDefault(); URHDash.clearErrors(form); fill(); });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        URHDash.clearErrors(form);
        var ok = true;
        if (!F.name.value.trim()) ok = URHDash.fieldError(F.name, "Enter your name.");
        if (!URHDash.isEmail(F.email.value)) ok = URHDash.fieldError(F.email, "Enter a valid email address.");
        else if (URHDash.emailTaken(F.email.value, "DESIGNER", id)) ok = URHDash.fieldError(F.email, "This email is already used by another account.");
        if (!/^[0-9+\-\s]{9,15}$/.test(F.phone.value.trim())) ok = URHDash.fieldError(F.phone, "Enter a valid phone number.");
        if (!ok) return;
        if (saveDesigner({ designerName: F.name.value.trim(), designerEmail: F.email.value.trim(), designerPhone: F.phone.value.trim() })) {
          URHDash.toast("Profile saved.");
        }
      });

      fill();
      paintCard();
    });
  </script>
</body>
</html>
