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
  <title>Profile | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="profile" data-adm-title="Profile">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-profile-grid">

          <!-- Avatar / photo -->
          <aside class="adm-panel adm-avatar-card" aria-labelledby="pcName">
            <div class="adm-avatar-xl" id="pcAvatar">A</div>
            <h3 id="pcName">Admin</h3>
            <p id="pcEmail"></p>

            <label class="adm-drop" id="photoDrop" for="photoInput">
              <i class="fas fa-camera"></i>
              <strong>Upload a profile photo</strong>
              <small>Click or drag an image here. JPG/JPEG, PNG or WEBP, up to 10 MB.</small>
            </label>
            <input type="file" id="photoInput" accept="image/png,image/jpeg,image/webp,.jpg,.jpeg,.jfif" hidden>
            <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="removePhoto" style="margin-top:12px" hidden>
              <i class="fas fa-trash"></i> Remove photo
            </button>

            <dl class="adm-meta-list">
              <div><dt>Admin ID</dt><dd id="pcId">-</dd></div>
              <div><dt>Role</dt><dd>Administrator</dd></div>
              <div><dt>Properties managed</dt><dd id="pcProps">0</dd></div>
              <div><dt>Signed in</dt><dd id="pcSince">-</dd></div>
            </dl>
          </aside>

          <div class="adm-stack">
            <!-- Profile details -->
            <section class="adm-panel" aria-labelledby="detailsHead">
              <div class="adm-panel-head">
                <div><h2 id="detailsHead">Profile Details</h2><p>Your name and contact details as shown to other admins.</p></div>
              </div>
              <form id="detailsForm" novalidate>
                <div class="adm-form-grid">
                  <div class="adm-field is-full">
                    <label for="dName">Full name <span class="req">*</span></label>
                    <input class="adm-input" id="dName" autocomplete="name">
                  </div>
                  <div class="adm-field">
                    <label for="dEmail">Email <span class="req">*</span></label>
                    <input class="adm-input" id="dEmail" type="email" autocomplete="email">
                    <span class="adm-hint">You use this email to log in.</span>
                  </div>
                  <div class="adm-field">
                    <label for="dPhone">Phone number</label>
                    <input class="adm-input" id="dPhone" autocomplete="tel" placeholder="e.g. 012-345 6789">
                  </div>
                </div>
                <div class="adm-form-actions">
                  <button type="reset" class="urh-btn urh-btn--ghost urh-btn--sm" id="detailsReset">Discard changes</button>
                  <button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> Save profile</button>
                </div>
              </form>
            </section>

            <section class="adm-panel" aria-labelledby="secHead">
              <div class="adm-panel-head">
                <div><h2 id="secHead">Password &amp; Notifications</h2><p>Change your password and email settings in Settings.</p></div>
                <a href="settings.php" class="urh-btn urh-btn--ghost urh-btn--sm"><i class="fas fa-gear"></i> Open Settings</a>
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
      var admin = URH.currentAdmin();
      if (!admin) return;
      var id = admin.adminID;

      function current() { return URH_DB.getAdmin(id); }
      function saveAdmin(changes) {
        var all = URH_DB.get();
        Object.assign(all.ADMIN.find(function (a) { return a.adminID === id; }), changes);
        URH_DB.save(all);
        URHDash.refreshShell();
        paintCard();
      }

      /* ------------------------------------------------------------ left card */
      function paintCard() {
        var a = current();
        var avatar = document.getElementById("pcAvatar");
        avatar.innerHTML = a.uiPhoto ? '<img src="' + URH.escape(URHDash.asset(a.uiPhoto)) + '" alt="Profile photo of ' + URH.escape(a.adminName) + '">' : URH.escape(URHDash.initials(a.adminName));
        document.getElementById("pcName").textContent = a.adminName;
        document.getElementById("pcEmail").textContent = a.adminEmail;
        document.getElementById("pcId").textContent = a.adminID;
        document.getElementById("pcProps").textContent = URH_DB.get().PROPERTIES.filter(function (p) { return p.adminID === id; }).length;
        var s = URH.session();
        document.getElementById("pcSince").textContent = s && s.at
          ? new Date(s.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
          : "-";
        document.getElementById("removePhoto").hidden = !a.uiPhoto;
      }

      /* ------------------------------------------------------------ photo upload */
      var drop = document.getElementById("photoDrop");
      var input = document.getElementById("photoInput");

      function handleFile(file) {
        if (!file) return;
        if (!(/^image\/(png|jpe?g|pjpeg|webp)$/.test(file.type) || (!file.type && /\.(jpe?g|jfif|pjpeg|pjp|png|webp)$/i.test(file.name)))) return URHDash.toast("Please choose a JPG/JPEG, PNG or WEBP image.", "error");
        if (file.size > 10 * 1024 * 1024) return URHDash.toast("That image is larger than 10 MB.", "error");

        var reader = new FileReader();
        reader.onload = function () {
          var img = new Image();
          img.onload = function () {
            // Square-crop and shrink to 256px so it fits in browser storage
            var size = 256, side = Math.min(img.width, img.height);
            var canvas = document.createElement("canvas");
            canvas.width = canvas.height = size;
            canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
            saveAdmin({ uiPhoto: canvas.toDataURL("image/jpeg", 0.85) });
            URHDash.toast("Profile photo updated.");
          };
          img.onerror = function () { URHDash.toast("That file could not be read as an image.", "error"); };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      }

      input.addEventListener("change", function () { handleFile(input.files[0]); input.value = ""; });
      ["dragenter", "dragover"].forEach(function (ev) {
        drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("is-over"); });
      });
      ["dragleave", "drop"].forEach(function (ev) {
        drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("is-over"); });
      });
      drop.addEventListener("drop", function (e) { handleFile(e.dataTransfer.files[0]); });
      document.getElementById("removePhoto").addEventListener("click", function () {
        saveAdmin({ uiPhoto: "" });
        URHDash.toast("Profile photo removed.");
      });

      /* ------------------------------------------------------------ details form */
      var dForm = document.getElementById("detailsForm");
      function fillDetails() {
        var a = current();
        dForm.querySelector("#dName").value = a.adminName;
        dForm.querySelector("#dEmail").value = a.adminEmail;
        dForm.querySelector("#dPhone").value = a.adminPhone || "";
      }
      dForm.addEventListener("reset", function (e) {
        e.preventDefault();
        URHDash.clearErrors(dForm);
        fillDetails();
      });
      dForm.addEventListener("submit", function (e) {
        e.preventDefault();
        URHDash.clearErrors(dForm);
        var name = dForm.querySelector("#dName"), email = dForm.querySelector("#dEmail"), phone = dForm.querySelector("#dPhone");
        var ok = true;
        if (!name.value.trim()) ok = URHDash.fieldError(name, "Enter your name.");
        if (!URHDash.isEmail(email.value)) ok = URHDash.fieldError(email, "Enter a valid email address.");
        else {
          var e2 = email.value.trim().toLowerCase();
          var all = URH_DB.get();
          var taken = URHDash.emailTaken(e2, "ADMIN", id);
          if (taken) ok = URHDash.fieldError(email, "This email is already used by another account.");
        }
        if (phone.value.trim() && !/^[0-9+\-\s]{9,15}$/.test(phone.value.trim())) ok = URHDash.fieldError(phone, "Enter a valid phone number.");
        if (!ok) return;
        saveAdmin({ adminName: name.value.trim(), adminEmail: email.value.trim(), adminPhone: phone.value.trim() });
        URHDash.toast("Profile details saved.");
      });

      fillDetails();
      paintCard();
    });
  </script>
</body>
</html>
