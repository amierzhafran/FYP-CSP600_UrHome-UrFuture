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
  <title>Manage Users | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="users" data-adm-title="Manage Users">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <section class="adm-panel">
          <div class="adm-panel-head">
            <div>
              <h2 id="usersHeading">User Accounts</h2>
              <p id="usersSub">Buyer, Designer and Admin accounts registered in the system.</p>
            </div>
            <div class="adm-tabs" role="tablist" aria-label="Account type" id="userTabs"></div>
          </div>

          <div class="adm-toolbar">
            <div class="adm-search">
              <i class="fas fa-magnifying-glass"></i>
              <input type="search" class="adm-input" id="userSearch" placeholder="Search name, email, phone or ID" aria-label="Search users">
            </div>
            <select class="adm-select" id="homeFilter" aria-label="Filter by home">
              <option value="all">All buyers</option>
              <option value="owner">Owners</option>
              <option value="progress">Booking in progress</option>
              <option value="browsing">Browsing (no home yet)</option>
            </select>
            <select class="adm-select" id="genderFilter" aria-label="Filter by gender">
              <option value="all">All genders</option>
              <option>Female</option>
              <option>Male</option>
            </select>
            <select class="adm-select" id="designerFilter" aria-label="Filter by verification" hidden>
              <option value="all">All designers</option>
              <option>Verified</option>
              <option>Pending Verification</option>
            </select>
            <button type="button" class="urh-btn" id="addUserBtn"><i class="fas fa-user-plus"></i> <span>Add Buyer</span></button>
          </div>

          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead id="userHead"></thead>
              <tbody id="userBody"></tbody>
            </table>
          </div>
          <div class="adm-table-foot"><span id="userCount"></span><span><i class="fas fa-lock"></i> Passwords are never shown. In the PHP version they will be stored hashed.</span></div>
        </section>
      </main>
    </div>
  </div>

  <script src="../<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/dashboard-ui.js') ?>"></script>
  <script>
    document.addEventListener("dash:ready", function () {
      "use strict";
      var esc = URH.escape;
      var params = new URLSearchParams(location.search);
      var tab = params.get("tab") === "admins" || params.get("new") === "admin" ? "admins"
              : (params.get("tab") === "designers" || params.get("new") === "designer" ? "designers" : "buyers");
      /* Admin role: Customization Admins manage designers only; the Head Admin manages everyone */
      var sc = URHDash.scope || URH_DB.adminScope(URHDash.admin);
      if (sc.designersOnly) tab = "designers";
      var SPECIALTIES = ["Interior", "Floor Plan", "Structural", "Landscape", "Renovation", "Electrical"];

      var search = document.getElementById("userSearch");
      var genderFilter = document.getElementById("genderFilter");
      var homeFilter = document.getElementById("homeFilter");
      var addBtn = document.getElementById("addUserBtn");
      var designerFilter = document.getElementById("designerFilter");

      function db() { return URH_DB.get(); }
      function me() { return URH.currentAdmin(); }
      function fullName(b) { return ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim(); }
      function emailTaken(email, exceptId) {
        email = email.trim().toLowerCase();
        return db().BUYER.some(function (b) { return b.buyerEmail.toLowerCase() === email && b.buyerID !== exceptId; }) ||
               db().ADMIN.some(function (a) { return a.adminEmail.toLowerCase() === email && a.adminID !== exceptId; }) ||
               db().DESIGNER.some(function (d) { return d.designerEmail.toLowerCase() === email && d.designerID !== exceptId; });
      }

      /* ------------------------------------------------------------ tabs + table */
      function render() {
        var all = db();
        document.getElementById("userTabs").innerHTML = sc.designersOnly ? "" :
          '<button type="button" role="tab" class="adm-tab' + (tab === "buyers" ? " is-active" : "") + '" aria-selected="' + (tab === "buyers") + '" data-tab="buyers"><i class="fas fa-user-group"></i> Buyers <b>' + all.BUYER.length + "</b></button>" +
          '<button type="button" role="tab" class="adm-tab' + (tab === "designers" ? " is-active" : "") + '" aria-selected="' + (tab === "designers") + '" data-tab="designers"><i class="fas fa-pen-ruler"></i> Designers <b>' + all.DESIGNER.length + "</b></button>" +
          '<button type="button" role="tab" class="adm-tab' + (tab === "admins" ? " is-active" : "") + '" aria-selected="' + (tab === "admins") + '" data-tab="admins"><i class="fas fa-user-shield"></i> Admins <b>' + all.ADMIN.length + "</b></button>";

        genderFilter.hidden = tab !== "buyers";
        homeFilter.hidden = tab !== "buyers";
        designerFilter.hidden = tab !== "designers";
        addBtn.querySelector("span").textContent = { buyers: "Add Buyer", designers: "Add Designer", admins: "Add Admin" }[tab];
        document.getElementById("usersHeading").textContent = { buyers: "Buyer Accounts", designers: "Designer Accounts", admins: "Admin Accounts" }[tab];
        document.getElementById("usersSub").textContent = {
          buyers: "People who browse, customize and book homes. Home shows what each buyer owns, what they are booking, or that they are still browsing.",
          designers: "Designers who review customized home designs. Only verified designers can log in and be assigned.",
          admins: "Developers and staff who manage listings and bookings."
        }[tab];

        if (tab === "buyers") renderBuyers(all); else if (tab === "designers") renderDesigners(all); else renderAdmins(all);
        URHDash.refreshShell();
      }

      /* What each buyer has: units they own, bookings / designs in progress, or nothing yet (browsing) */
      var OPEN_BOOKING = ["Pending", "Action Required", "Approved"];
      var OPEN_DESIGN = ["Pending Assignment", "Assigned", "In Review", "Revision Needed"];
      function homeIndex(all) {
        var idx = {};
        all.BUYER.forEach(function (b) { idx[b.buyerID] = { owned: [], open: [], designs: [] }; });
        (all.UNIT || []).forEach(function (u) { if (u.ownerBuyerID && idx[u.ownerBuyerID]) idx[u.ownerBuyerID].owned.push(u); });
        all.BOOKINGS.forEach(function (bk) { if (idx[bk.buyerID] && OPEN_BOOKING.indexOf(bk.bookingStatus) !== -1) idx[bk.buyerID].open.push(bk); });
        (all.CUSTOMIZATION || []).forEach(function (c) { if (idx[c.buyerID] && OPEN_DESIGN.indexOf(c.status) !== -1) idx[c.buyerID].designs.push(c); });
        Object.keys(idx).forEach(function (id) {
          var h = idx[id];
          h.kind = h.owned.length ? "owner" : (h.open.length || h.designs.length ? "progress" : "browsing");
        });
        return idx;
      }
      function propName(all, id) { var p = all.PROPERTIES.find(function (x) { return x.propertyID === id; }); return p ? p.propertyName : id; }
      function homeCell(all, h) {
        if (h.kind === "owner") {
          return '<span class="adm-home is-owner"><i class="fas fa-house-circle-check"></i> Owner</span>' + h.owned.map(function (u) {
            return '<small class="adm-home-line"><strong>' + esc(propName(all, u.propertyID)) + "</strong> &middot; " + esc(u.unitID) +
              (u.bookingID ? " &middot; via " + esc(u.bookingID) : " &middot; 2026 sale") + "</small>";
          }).join("") + h.open.map(function (bk) { return '<small class="adm-home-line">+ ' + esc(bk.bookingID) + " &middot; " + esc(propName(all, bk.propertyID)) + " &middot; " + esc(bk.bookingStatus) + "</small>"; }).join("");
        }
        if (h.kind === "progress") {
          return '<span class="adm-home is-progress"><i class="fas fa-hourglass-half"></i> Booking in progress</span>' +
            h.open.map(function (bk) { return '<small class="adm-home-line">' + esc(bk.bookingID) + " &middot; " + esc(propName(all, bk.propertyID)) + " &middot; " + esc(bk.bookingStatus) + "</small>"; }).join("") +
            h.designs.map(function (c) { return '<small class="adm-home-line">' + esc(c.customizationID) + " &middot; own design &middot; " + esc(c.status) + "</small>"; }).join("");
        }
        return '<span class="adm-home is-browsing"><i class="far fa-eye"></i> Browsing</span><small class="adm-home-line">No booking or home yet</small>';
      }

      function renderBuyers(all) {
        var idx = homeIndex(all);
        var count = function (k) { return all.BUYER.filter(function (b) { return idx[b.buyerID].kind === k; }).length; };
        var labels = { all: "All buyers (" + all.BUYER.length + ")", owner: "Owners (" + count("owner") + ")", progress: "Booking in progress (" + count("progress") + ")", browsing: "Browsing, no home yet (" + count("browsing") + ")" };
        Array.prototype.forEach.call(homeFilter.options, function (o) { o.textContent = labels[o.value]; });
        document.getElementById("userHead").innerHTML =
          "<tr><th>Buyer</th><th>Email &amp; phone</th><th>Home</th><th>IC &amp; gender</th><th class=\"t-right\">Actions</th></tr>";
        var rows = all.BUYER.filter(function (b) {
          var h = idx[b.buyerID];
          var homeWords = h.owned.map(function (u) { return u.unitID + " " + propName(all, u.propertyID); })
            .concat(h.open.map(function (bk) { return bk.bookingID + " " + propName(all, bk.propertyID); })).join(" ");
          return (genderFilter.value === "all" || b.buyerGender === genderFilter.value) &&
                 (homeFilter.value === "all" || h.kind === homeFilter.value) &&
                 URHDash.matches(search.value, [b.buyerID, fullName(b), b.buyerEmail, b.buyerPhoneNumber, b.buyerICNumber, homeWords]);
        });
        document.getElementById("userBody").innerHTML = rows.length ? rows.map(function (b) {
          var h = idx[b.buyerID];
          return "<tr>" +
            '<td><div class="adm-cell-user">' + URHDash.avatar(fullName(b) || b.buyerEmail, b.uiPhoto) + "<span><strong>" + esc(fullName(b) || "(name not set)") + "</strong><small>" + esc(b.buyerID) + "</small></span></div></td>" +
            '<td class="adm-mail-cell">' + esc(b.buyerEmail) + '<small class="adm-home-line">' + esc(b.buyerPhoneNumber || "No phone") + "</small></td>" +
            '<td class="adm-home-cell">' + homeCell(all, h) + "</td>" +
            '<td><span class="t-id t-nowrap">' + esc(b.buyerICNumber || "-") + '</span><small class="adm-home-line">' + esc(b.buyerGender || "Gender not set") + "</small></td>" +
            '<td><div class="adm-row-actions">' +
              '<button type="button" class="adm-icon-btn" data-view-buyer="' + esc(b.buyerID) + '" title="Details" aria-label="Details of ' + esc(fullName(b)) + '"><i class="far fa-id-card"></i></button>' +
              '<button type="button" class="adm-icon-btn" data-edit-buyer="' + esc(b.buyerID) + '" title="Edit" aria-label="Edit ' + esc(fullName(b)) + '"><i class="fas fa-pen"></i></button>' +
              '<button type="button" class="adm-icon-btn is-danger" data-del-buyer="' + esc(b.buyerID) + '" title="Delete" aria-label="Delete ' + esc(fullName(b)) + '"><i class="fas fa-trash"></i></button>' +
            "</div></td></tr>";
        }).join("") : '<tr class="adm-empty-row"><td colspan="5"><i class="fas fa-user-slash"></i>No buyers match your search.</td></tr>';
        document.getElementById("userCount").textContent = "Showing " + rows.length + " of " + all.BUYER.length + " buyers";
      }

      /* Full details of one buyer: profile, homes owned (with proof), bookings and designs */
      function buyerDetails(id) {
        var all = db(), b = all.BUYER.find(function (x) { return x.buyerID === id; });
        if (!b) return;
        var h = homeIndex(all)[id];
        var bks = all.BOOKINGS.filter(function (x) { return x.buyerID === id; });
        var cus = (all.CUSTOMIZATION || []).filter(function (x) { return x.buyerID === id; });
        var row = function (k, v) { return "<div><small>" + esc(k) + "</small><span>" + esc(v) + "</span></div>"; };
        var body = '<div class="adm-detail" style="margin:0">' +
          row("Buyer ID", b.buyerID) + row("Email", b.buyerEmail) + row("Phone", b.buyerPhoneNumber || "-") + row("IC number", b.buyerICNumber || "-") +
          row("Gender", b.buyerGender || "-") + row("Salary", b.buyerSalary ? URH.formatRM(b.buyerSalary) : "-") + row("Address", b.buyerAddress || "-") +
          row("Status", h.kind === "owner" ? "Owner" : h.kind === "progress" ? "Booking in progress" : "Browsing (no home yet)") + "</div>";
        body += '<h4 class="adm-unit-head">Homes owned <small>' + h.owned.length + "</small></h4>" + (h.owned.length ? h.owned.map(function (u) {
          var docs = URH_DB.ownershipDocs(u.unitID);
          return '<div class="adm-home-card"><div><strong>' + esc(propName(all, u.propertyID)) + " &middot; " + esc(u.unitID) + "</strong>" +
            "<small>" + esc(u.unitType || "") + " &middot; bought " + esc(u.purchaseYear || "-") + (u.bookingID ? " through booking " + esc(u.bookingID) : " (2026 sale)") +
            (u.jointOwnerName ? " &middot; joint owner: " + esc(u.jointOwnerName) : "") + "</small></div>" +
            '<span class="adm-owner-docs adm-owner-docs--row">' + docs.map(function (d) {
              return '<a href="../' + esc(d.file) + '" target="_blank" rel="noopener" title="' + esc(d.label) + '"><i class="fas fa-file-pdf"></i> ' + esc(d.docType.toUpperCase()) + "</a>";
            }).join("") + "</span></div>";
        }).join("") : '<p class="t-muted" style="margin:0">No home owned yet.</p>');
        body += '<h4 class="adm-unit-head">Bookings <small>' + bks.length + "</small></h4>" + (bks.length ? bks.map(function (x) {
          return '<div class="adm-home-card"><div><strong>' + esc(x.bookingID) + " &middot; " + esc(propName(all, x.propertyID)) + "</strong><small>" + esc(x.selectedLotSize || "") + " &middot; booked " + esc(x.bookingDate || "-") + "</small></div>" +
            '<span class="urh-status urh-status--' + esc(String(x.bookingStatus || "").toLowerCase().replace(/[^a-z]+/g, "-")) + '">' + esc(x.bookingStatus) + "</span></div>";
        }).join("") : '<p class="t-muted" style="margin:0">No bookings yet.</p>');
        if (cus.length) body += '<h4 class="adm-unit-head">Own designs (Floorly) <small>' + cus.length + "</small></h4>" + cus.map(function (c) {
          return '<div class="adm-home-card"><div><strong>' + esc(c.designName || c.customizationID) + "</strong><small>" + esc(c.customizationID) + "</small></div><span class=\"urh-tag\">" + esc(c.status) + "</span></div>";
        }).join("");
        var m = URHDash.openModal({
          title: fullName(b) || b.buyerEmail, subtitle: "Buyer account " + b.buyerID, size: "lg",
          icon: '<div style="margin-bottom:10px">' + URHDash.avatar(fullName(b) || b.buyerEmail, b.uiPhoto) + "</div>",
          body: body,
          foot: '<button type="button" class="urh-btn urh-btn--ghost" data-adm-close>Close</button><button type="button" class="urh-btn" data-adm-close data-detail-edit><i class="fas fa-pen"></i> Edit</button>'
        });
        m.el.querySelector("[data-detail-edit]").addEventListener("click", function () { buyerForm(b.buyerID); });
      }

      function renderAdmins(all) {
        document.getElementById("userHead").innerHTML =
          "<tr><th>Admin</th><th>Role</th><th>Email</th><th>Phone</th><th>Properties managed</th><th class=\"t-right\">Actions</th></tr>";
        var self = me();
        var rows = all.ADMIN.filter(function (a) {
          return URHDash.matches(search.value, [a.adminID, a.adminName, a.adminEmail, a.adminPhone]);
        });
        document.getElementById("userBody").innerHTML = rows.length ? rows.map(function (a) {
          var owned = all.PROPERTIES.filter(function (p) { return p.adminID === a.adminID; });
          var role = URH_DB.adminRole(a);
          var isMe = self && self.adminID === a.adminID;
          return "<tr>" +
            '<td><div class="adm-cell-user">' + URHDash.avatar(a.adminName, a.uiPhoto) + "<span><strong>" + esc(a.adminName) + (isMe ? ' <span class="urh-tag">You</span>' : "") + "</strong><small>" + esc(a.adminID) + "</small></span></div></td>" +
            '<td><span class="urh-tag"><i class="fas ' + ({ "Head Admin": "fa-crown", "Property Admin": "fa-building", "Customization Admin": "fa-pen-ruler" }[role]) + '"></i> ' + esc(role) + "</span></td>" +
            "<td>" + esc(a.adminEmail) + "</td>" +
            '<td class="t-nowrap">' + esc(a.adminPhone || "-") + "</td>" +
            "<td>" + (role === "Head Admin" ? '<span class="t-muted">All properties</span>' : role === "Customization Admin" ? '<span class="t-muted">Customization requests</span>'
              : (owned.length ? owned.map(function (p) { return esc(p.propertyName); }).join("<br>") : '<span class="t-muted">None yet</span>')) + "</td>" +
            '<td><div class="adm-row-actions">' +
              (isMe ? '<a class="adm-icon-btn" href="profile.php" title="Edit in Profile Settings" aria-label="Edit your profile"><i class="fas fa-user-gear"></i></a>'
                    : '<button type="button" class="adm-icon-btn" data-edit-admin="' + esc(a.adminID) + '" title="Edit" aria-label="Edit ' + esc(a.adminName) + '"><i class="fas fa-pen"></i></button>') +
              '<button type="button" class="adm-icon-btn is-danger" data-del-admin="' + esc(a.adminID) + '" title="Delete" aria-label="Delete ' + esc(a.adminName) + '"' + (isMe ? " disabled" : "") + '><i class="fas fa-trash"></i></button>' +
            "</div></td></tr>";
        }).join("") : '<tr class="adm-empty-row"><td colspan="6"><i class="fas fa-user-slash"></i>No admins match your search.</td></tr>';
        document.getElementById("userCount").textContent = "Showing " + rows.length + " of " + all.ADMIN.length + " admins";
      }

      /* ------------------------------------------------------------ designers */
      function renderDesigners(all) {
        document.getElementById("userHead").innerHTML =
          "<tr><th>Designer</th><th>Email &amp; phone</th><th>Specialty</th><th>Verification</th><th>Active requests</th><th class=\"t-right\">Actions</th></tr>";
        var rows = all.DESIGNER.filter(function (d) {
          return (designerFilter.value === "all" || d.designerStatus === designerFilter.value) &&
                 URHDash.matches(search.value, [d.designerID, d.designerName, d.designerEmail, d.designerPhone, (d.designerSpecialty || []).join(" ")]);
        });
        document.getElementById("userBody").innerHTML = rows.length ? rows.map(function (d) {
          var active = all.CUSTOMIZATION.filter(function (c) { return c.designerID === d.designerID && c.status !== "Approved"; }).length;
          var verified = d.designerStatus === "Verified";
          return "<tr>" +
            '<td><div class="adm-cell-user">' + URHDash.avatar(d.designerName, d.uiPhoto) + "<span><strong>" + esc(d.designerName) + "</strong><small>" + esc(d.designerID) + (d.uiJoined ? " &middot; joined " + esc(URH.formatDate(d.uiJoined)) : "") + "</small></span></div></td>" +
            "<td>" + esc(d.designerEmail) + '<br><span class="t-muted t-nowrap">' + esc(d.designerPhone || "-") + "</span></td>" +
            '<td><div class="adm-chips">' + (d.designerSpecialty || []).map(function (s) { return '<span class="adm-chip">' + esc(s) + "</span>"; }).join("") + "</div></td>" +
            '<td><span class="' + URH.statusClass(d.designerStatus) + '">' + esc(d.designerStatus) + "</span></td>" +
            '<td><span class="urh-tag"><i class="fas fa-inbox"></i> ' + active + "</span></td>" +
            '<td><div class="adm-row-actions">' +
              (verified ? "" : '<button type="button" class="urh-btn urh-btn--sm" data-verify-designer="' + esc(d.designerID) + '"><i class="fas fa-user-check"></i> Verify</button>') +
              '<button type="button" class="adm-icon-btn" data-edit-designer="' + esc(d.designerID) + '" title="Edit" aria-label="Edit ' + esc(d.designerName) + '"><i class="fas fa-pen"></i></button>' +
              '<button type="button" class="adm-icon-btn is-danger" data-del-designer="' + esc(d.designerID) + '" title="Delete" aria-label="Delete ' + esc(d.designerName) + '"><i class="fas fa-trash"></i></button>' +
            "</div></td></tr>";
        }).join("") : '<tr class="adm-empty-row"><td colspan="6"><i class="fas fa-user-slash"></i>No designers match your search.</td></tr>';
        document.getElementById("userCount").textContent = "Showing " + rows.length + " of " + all.DESIGNER.length + " designers";
      }

      /** Specialty tag picker: preset chips you can toggle, plus your own tags. */
      function specialtyPicker(selected) {
        var extra = selected.filter(function (s) { return SPECIALTIES.indexOf(s) === -1; });
        return '<div class="adm-field is-full"><span class="adm-label" id="spLabel">Specialty tags <span class="req">*</span></span>' +
          '<div class="adm-chips" id="spChips" role="group" aria-labelledby="spLabel" style="gap:8px">' +
            SPECIALTIES.concat(extra).map(function (s) {
              var on = selected.indexOf(s) !== -1;
              return '<button type="button" class="adm-chip' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" data-sp="' + esc(s) + '">' +
                '<i class="fas ' + (on ? "fa-check" : "fa-plus") + '"></i> ' + esc(s) + "</button>";
            }).join("") +
          "</div>" +
          '<input class="adm-input" id="spNew" placeholder="Add another specialty and press Enter" style="margin-top:10px">' +
          '<span class="adm-hint">Admins use these tags to pick the right designer for each request.</span></div>';
      }
      function bindSpecialty(root) {
        var box = root.querySelector("#spChips"), input = root.querySelector("#spNew");
        function toggle(btn) {
          var on = btn.getAttribute("aria-pressed") !== "true";
          btn.setAttribute("aria-pressed", on);
          btn.classList.toggle("is-on", on);
          btn.querySelector("i").className = "fas " + (on ? "fa-check" : "fa-plus");
        }
        box.addEventListener("click", function (e) { var b = e.target.closest("[data-sp]"); if (b) toggle(b); });
        input.addEventListener("keydown", function (e) {
          if (e.key !== "Enter") return;
          e.preventDefault();
          var v = input.value.trim();
          input.value = "";
          if (!v) return;
          var found = Array.prototype.find.call(box.querySelectorAll("[data-sp]"), function (b) { return b.getAttribute("data-sp").toLowerCase() === v.toLowerCase(); });
          if (found) { if (found.getAttribute("aria-pressed") !== "true") toggle(found); return; }
          box.insertAdjacentHTML("beforeend", '<button type="button" class="adm-chip is-on" aria-pressed="true" data-sp="' + esc(v) + '"><i class="fas fa-check"></i> ' + esc(v) + "</button>");
        });
        return function () {
          return Array.prototype.filter.call(box.querySelectorAll("[data-sp]"), function (b) { return b.getAttribute("aria-pressed") === "true"; })
            .map(function (b) { return b.getAttribute("data-sp"); });
        };
      }

      function designerForm(id) {
        var d = id ? URH_DB.getDesigner(id) : null;
        var body =
          '<form id="userForm" novalidate><div class="adm-form-grid">' +
            '<div class="adm-field is-full"><label for="dN">Full name <span class="req">*</span></label><input class="adm-input" id="dN" value="' + esc(d ? d.designerName : "") + '"></div>' +
            '<div class="adm-field"><label for="dE">Email <span class="req">*</span></label><input class="adm-input" id="dE" type="email" value="' + esc(d ? d.designerEmail : "") + '"></div>' +
            '<div class="adm-field"><label for="dP">Phone number <span class="req">*</span></label><input class="adm-input" id="dP" placeholder="e.g. 012-345 6789" value="' + esc(d ? d.designerPhone || "" : "") + '"></div>' +
            specialtyPicker(d ? (d.designerSpecialty || []) : []) +
            '<div class="adm-field"><label for="dS">Verification</label><select class="adm-select" id="dS">' +
              ["Pending Verification", "Verified"].map(function (s) { return "<option" + ((d ? d.designerStatus : "Pending Verification") === s ? " selected" : "") + ">" + s + "</option>"; }).join("") +
            "</select></div>" +
            passwordField(!d) +
          "</div></form>";
        var m = URHDash.openModal({
          title: d ? "Edit designer " + d.designerID : "Add a designer account",
          subtitle: d ? d.designerName : "Designers can log in once they are verified.",
          body: body,
          foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
                '<button type="submit" form="userForm" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> ' + (d ? "Save changes" : "Create designer") + "</button>"
        });
        URHDash.bindEyes(m.el);
        var getTags = bindSpecialty(m.el);
        var form = m.el.querySelector("#userForm");
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          URHDash.clearErrors(form);
          var f = function (sel) { return form.querySelector(sel); };
          var tags = getTags();
          var ok = true;
          if (!f("#dN").value.trim()) ok = URHDash.fieldError(f("#dN"), "Enter the designer's name.");
          if (!URHDash.isEmail(f("#dE").value)) ok = URHDash.fieldError(f("#dE"), "Enter a valid email address.");
          else if (emailTaken(f("#dE").value, d ? d.designerID : null)) ok = URHDash.fieldError(f("#dE"), "This email has been taken by another account.");
          if (!/^[0-9+\-\s]{9,15}$/.test(f("#dP").value.trim())) ok = URHDash.fieldError(f("#dP"), "Enter a valid phone number.");
          if (!tags.length) ok = URHDash.fieldError(f("#spNew"), "Choose at least one specialty.");
          ok = checkPassword(form, !d, ok);
          if (!ok) return;
          var data = {
            designerName: f("#dN").value.trim(),
            designerEmail: f("#dE").value.trim(),
            designerPhone: f("#dP").value.trim(),
            designerSpecialty: tags,
            designerStatus: f("#dS").value
          };
          if (f("#uPass").value) data.designerPassword = f("#uPass").value;
          var all = db();
          if (d) Object.assign(all.DESIGNER.find(function (x) { return x.designerID === d.designerID; }), data);
          else all.DESIGNER.push(Object.assign({ designerID: URH_DB.nextId("DESIGNER", "designerID", "DS"), uiPhoto: "", uiJoined: new Date().toISOString().slice(0, 10) }, data));
          URH_DB.save(all);
          m.close();
          render();
          URHDash.toast(d ? "Designer " + d.designerID + " updated." : data.designerName + " added as a designer.");
        });
      }

      function verifyDesigner(id) {
        var d = URH_DB.getDesigner(id);
        if (!d) return;
        var body =
          '<div class="adm-detail">' +
            "<h4>Applicant</h4>" +
            "<div><small>Name</small><span>" + esc(d.designerName) + "</span></div>" +
            "<div><small>Email</small><span>" + esc(d.designerEmail) + "</span></div>" +
            "<div><small>Phone</small><span>" + esc(d.designerPhone || "-") + "</span></div>" +
            "<div><small>Registered</small><span>" + esc(d.uiJoined ? URH.formatDate(d.uiJoined) : "-") + "</span></div>" +
          "</div>" +
          '<div class="adm-form-grid">' + specialtyPicker(d.designerSpecialty || []) + "</div>" +
          '<div class="adm-note"><i class="fas fa-circle-info"></i><div>Verified designers can log in to the Designer Studio and can be assigned customization requests.</div></div>';
        var m = URHDash.openModal({
          title: "Verify " + d.designerName,
          subtitle: "Check the details and confirm the specialty tags.",
          body: body,
          foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Keep pending</button>' +
                '<button type="button" class="urh-btn urh-btn--sm" id="vfOk"><i class="fas fa-user-check"></i> Verify designer</button>'
        });
        var getTags = bindSpecialty(m.el);
        m.el.querySelector("#vfOk").addEventListener("click", function () {
          var tags = getTags();
          if (!tags.length) return URHDash.fieldError(m.el.querySelector("#spNew"), "Choose at least one specialty.");
          URH_DB.update("DESIGNER", "designerID", id, { designerStatus: "Verified", designerSpecialty: tags });
          m.close();
          render();
          URHDash.toast(d.designerName + " is verified and can now be assigned requests.");
        });
      }

      function deleteDesigner(id) {
        var d = URH_DB.getDesigner(id);
        var active = db().CUSTOMIZATION.filter(function (c) { return c.designerID === id && c.status !== "Approved"; }).length;
        if (active) {
          return URHDash.confirm({
            tone: "info", hideCancel: true, confirmText: "OK",
            title: "Can't delete " + d.designerName,
            message: d.designerName + " is reviewing " + active + " request" + (active === 1 ? "" : "s") + ". Reassign them in Manage Bookings first."
          });
        }
        URHDash.confirm({
          title: "Delete " + d.designerName + "?",
          message: "The designer account " + id + " (" + d.designerEmail + ") will be removed and can no longer log in.",
          confirmText: "Delete designer"
        }).then(function (yes) {
          if (!yes) return;
          var all = db();
          all.DESIGNER = all.DESIGNER.filter(function (x) { return x.designerID !== id; });
          URH_DB.save(all);
          render();
          URHDash.toast("Designer " + id + " deleted.");
        });
      }

      /* ------------------------------------------------------------ shared bits */
      function passwordField(isNew) {
        return '<div class="adm-field' + (isNew ? "" : "") + '"><label for="uPass">' + (isNew ? 'Password <span class="req">*</span>' : "New password") + "</label>" +
          '<div class="adm-input-wrap"><input class="adm-input" id="uPass" type="password" autocomplete="new-password" placeholder="' + (isNew ? "At least 8 characters" : "Leave blank to keep current") + '">' +
          '<button type="button" class="adm-eye" data-adm-eye="uPass" aria-label="Show password"><i class="far fa-eye-slash"></i></button></div></div>';
      }

      function checkPassword(form, isNew, ok) {
        var pass = form.querySelector("#uPass");
        if (isNew && !pass.value) return URHDash.fieldError(pass, "Set a password for this account.");
        if (pass.value && pass.value.length < 8) return URHDash.fieldError(pass, "Use at least 8 characters.");
        return ok;
      }

      /* ------------------------------------------------------------ buyer form */
      function buyerForm(id) {
        var b = id ? URH_DB.getBuyer(id) : null;
        var body =
          '<form id="userForm" novalidate><div class="adm-form-grid">' +
            '<div class="adm-field"><label for="uF">First name <span class="req">*</span></label><input class="adm-input" id="uF" value="' + esc(b ? b.buyerFName : "") + '"></div>' +
            '<div class="adm-field"><label for="uL">Last name <span class="req">*</span></label><input class="adm-input" id="uL" value="' + esc(b ? b.buyerLName : "") + '"></div>' +
            '<div class="adm-field"><label for="uIC">IC number <span class="req">*</span></label><input class="adm-input" id="uIC" placeholder="e.g. 990214-03-5522" value="' + esc(b ? b.buyerICNumber : "") + '"></div>' +
            '<div class="adm-field"><label for="uG">Gender <span class="req">*</span></label><select class="adm-select" id="uG">' +
              '<option value="">Select gender</option>' + ["Female", "Male"].map(function (g) { return "<option" + (b && b.buyerGender === g ? " selected" : "") + ">" + g + "</option>"; }).join("") +
            "</select></div>" +
            '<div class="adm-field"><label for="uE">Email <span class="req">*</span></label><input class="adm-input" id="uE" type="email" value="' + esc(b ? b.buyerEmail : "") + '"></div>' +
            '<div class="adm-field"><label for="uP">Phone number <span class="req">*</span></label><input class="adm-input" id="uP" placeholder="e.g. 012-345 6789" value="' + esc(b ? b.buyerPhoneNumber : "") + '"></div>' +
            '<div class="adm-field is-full"><label for="uA">Address</label><textarea class="adm-textarea" id="uA" rows="2">' + esc(b ? b.buyerAddress : "") + "</textarea></div>" +
            '<div class="adm-field"><label for="uS">Monthly salary (RM)</label><input class="adm-input" id="uS" type="number" min="0" step="100" value="' + esc(b && b.buyerSalary ? b.buyerSalary : "") + '"></div>' +
            passwordField(!b) +
          "</div></form>";

        var m = URHDash.openModal({
          title: b ? "Edit buyer " + b.buyerID : "Add a buyer account",
          subtitle: b ? fullName(b) : "Creates a Buyer who can log in and make bookings.",
          body: body,
          foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
                '<button type="submit" form="userForm" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> ' + (b ? "Save changes" : "Create buyer") + "</button>"
        });
        URHDash.bindEyes(m.el);
        var form = m.el.querySelector("#userForm");

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          URHDash.clearErrors(form);
          var f = function (sel) { return form.querySelector(sel); };
          var ok = true;
          if (!f("#uF").value.trim()) ok = URHDash.fieldError(f("#uF"), "Enter the first name.");
          if (!f("#uL").value.trim()) ok = URHDash.fieldError(f("#uL"), "Enter the last name.");
          if (!/^\d{6}-\d{2}-\d{4}$/.test(f("#uIC").value.trim())) ok = URHDash.fieldError(f("#uIC"), "Use the format 000000-00-0000.");
          if (!f("#uG").value) ok = URHDash.fieldError(f("#uG"), "Select a gender.");
          if (!URHDash.isEmail(f("#uE").value)) ok = URHDash.fieldError(f("#uE"), "Enter a valid email address.");
          else if (emailTaken(f("#uE").value, b ? b.buyerID : null)) ok = URHDash.fieldError(f("#uE"), "This email has been taken by another account.");
          if (!/^[0-9+\-\s]{9,15}$/.test(f("#uP").value.trim())) ok = URHDash.fieldError(f("#uP"), "Enter a valid phone number.");
          ok = checkPassword(form, !b, ok);
          if (!ok) return;

          var data = {
            buyerFName: f("#uF").value.trim(),
            buyerLName: f("#uL").value.trim(),
            buyerICNumber: f("#uIC").value.trim(),
            buyerGender: f("#uG").value,
            buyerEmail: f("#uE").value.trim(),
            buyerPhoneNumber: f("#uP").value.trim(),
            buyerAddress: f("#uA").value.trim(),
            buyerSalary: Number(f("#uS").value) || 0
          };
          if (f("#uPass").value) data.buyerPassword = f("#uPass").value;

          if (b) {
            var all = db();
            Object.assign(all.BUYER.find(function (x) { return x.buyerID === b.buyerID; }), data);
            URH_DB.save(all);
          } else {
            URH_DB.addBuyer(data);
          }
          m.close();
          render();
          URHDash.toast(b ? "Buyer " + b.buyerID + " updated." : data.buyerFName + " added as a buyer.");
        });
      }

      /* ------------------------------------------------------------ admin form */
      function adminForm(id) {
        var a = id ? URH_DB.getAdmin(id) : null;
        var body =
          '<form id="userForm" novalidate><div class="adm-form-grid">' +
            '<div class="adm-field is-full"><label for="aN">Full name <span class="req">*</span></label><input class="adm-input" id="aN" value="' + esc(a ? a.adminName : "") + '"></div>' +
            '<div class="adm-field"><label for="aE">Email <span class="req">*</span></label><input class="adm-input" id="aE" type="email" value="' + esc(a ? a.adminEmail : "") + '"></div>' +
            '<div class="adm-field"><label for="aP">Phone number</label><input class="adm-input" id="aP" value="' + esc(a ? a.adminPhone || "" : "") + '"></div>' +
            '<div class="adm-field"><label for="aR">Admin role <span class="req">*</span></label><select class="adm-select" id="aR">' + URH_DB.ADMIN_ROLES.map(function (r) {
              return "<option" + ((a ? URH_DB.adminRole(a) : "Property Admin") === r ? " selected" : "") + ">" + r + "</option>";
            }).join("") + '</select><span class="adm-hint">Head Admin: everything. Property Admin: their properties and bookings (assign properties in Manage Properties). Customization Admin: design requests and designers.</span></div>' +
            passwordField(!a) +
          "</div></form>";

        var m = URHDash.openModal({
          title: a ? "Edit admin " + a.adminID : "Add an admin account",
          subtitle: a ? a.adminName : "Admins can manage properties, bookings and users.",
          body: body,
          foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
                '<button type="submit" form="userForm" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> ' + (a ? "Save changes" : "Create admin") + "</button>"
        });
        URHDash.bindEyes(m.el);
        var form = m.el.querySelector("#userForm");

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          URHDash.clearErrors(form);
          var f = function (sel) { return form.querySelector(sel); };
          var ok = true;
          if (!f("#aN").value.trim()) ok = URHDash.fieldError(f("#aN"), "Enter the admin's name.");
          if (!URHDash.isEmail(f("#aE").value)) ok = URHDash.fieldError(f("#aE"), "Enter a valid email address.");
          else if (emailTaken(f("#aE").value, a ? a.adminID : null)) ok = URHDash.fieldError(f("#aE"), "This email has been taken by another account.");
          ok = checkPassword(form, !a, ok);
          if (!ok) return;

          var all = db();
          var data = { adminName: f("#aN").value.trim(), adminEmail: f("#aE").value.trim(), adminPhone: f("#aP").value.trim(), adminRole: f("#aR").value };
          if (f("#uPass").value) data.adminPassword = f("#uPass").value;
          if (a) {
            Object.assign(all.ADMIN.find(function (x) { return x.adminID === a.adminID; }), data);
          } else {
            all.ADMIN.push(Object.assign({ adminID: URH_DB.nextId("ADMIN", "adminID", "AD"), uiPhoto: "" }, data));
          }
          URH_DB.save(all);
          m.close();
          render();
          URHDash.toast(a ? "Admin " + a.adminID + " updated." : data.adminName + " added as an admin.");
        });
      }

      /* ------------------------------------------------------------ delete */
      function deleteBuyer(id) {
        var b = URH_DB.getBuyer(id);
        var n = db().BOOKINGS.filter(function (x) { return x.buyerID === id; }).length;
        if (n > 0) {
          return URHDash.confirm({
            tone: "info", hideCancel: true, confirmText: "OK",
            title: "Can't delete " + (fullName(b) || id),
            message: "This buyer has " + n + " booking" + (n === 1 ? "" : "s") + ". Cancel or reject the bookings first so the records stay consistent."
          });
        }
        /* Everything else that belongs to this buyer is cleaned up too, so a new account that later
           gets the same ID (e.g. U-0337 again) starts empty. */
        var cur = db();
        var nDesigns = (cur.CUSTOMIZATION || []).filter(function (x) { return x.buyerID === id; }).length;
        var nNotes = (cur.NOTIFICATION || []).filter(function (x) { return x.buyerID === id; }).length;
        var nHomes = (cur.UNIT || []).filter(function (u) { return u.ownerBuyerID === id; }).length;
        var extra = [];
        if (nDesigns) extra.push(nDesigns + " Floorly design" + (nDesigns === 1 ? "" : "s") + " (with " + (nDesigns === 1 ? "its" : "their") + " messages and revisions)");
        if (nNotes) extra.push(nNotes + " notification" + (nNotes === 1 ? "" : "s"));
        if (nHomes) extra.push("the link to " + nHomes + " owned home" + (nHomes === 1 ? "" : "s") + " (the home stays sold, under the owner's name)");
        URHDash.confirm({
          title: "Delete " + (fullName(b) || id) + "?",
          message: "The buyer account " + id + " (" + b.buyerEmail + ") will be removed and can no longer log in." +
            (extra.length ? " This also removes " + extra.join(", ") + "." : ""),
          confirmText: "Delete buyer"
        }).then(function (yes) {
          if (!yes) return;
          var all = db();
          all.BUYER = all.BUYER.filter(function (x) { return x.buyerID !== id; });
          all.CUSTOMIZATION = (all.CUSTOMIZATION || []).filter(function (x) { return x.buyerID !== id; });
          all.NOTIFICATION = (all.NOTIFICATION || []).filter(function (x) { return x.buyerID !== id; });
          (all.UNIT || []).forEach(function (u) { if (u.ownerBuyerID === id) u.ownerBuyerID = null; });
          Object.keys(all.UNIT_OWNERS || {}).forEach(function (k) {
            var r = all.UNIT_OWNERS[k];
            if (r && r.buyerID === id) { delete r.buyerID; r.ownerEmail = null; }
          });
          URH_DB.save(all);
          render();
          URHDash.toast("Buyer " + id + " deleted" + (extra.length ? ", with their designs and notifications." : "."));
        });
      }

      function deleteAdmin(id) {
        var a = URH_DB.getAdmin(id);
        var self = me();
        if (self && self.adminID === id) return;
        var n = db().PROPERTIES.filter(function (p) { return p.adminID === id; }).length;
        URHDash.confirm({
          title: "Delete " + a.adminName + "?",
          message: n
            ? a.adminName + " manages " + n + " propert" + (n === 1 ? "y" : "ies") + ". They will be reassigned to you (" + (self ? self.adminName : "current admin") + ")."
            : "The admin account " + id + " will be removed and can no longer log in.",
          confirmText: "Delete admin"
        }).then(function (yes) {
          if (!yes) return;
          var all = db();
          all.PROPERTIES.forEach(function (p) { if (p.adminID === id && self) p.adminID = self.adminID; });
          all.ADMIN = all.ADMIN.filter(function (x) { return x.adminID !== id; });
          URH_DB.save(all);
          render();
          URHDash.toast("Admin " + id + " deleted" + (n ? "; properties reassigned." : "."));
        });
      }

      /* ------------------------------------------------------------ events */
      document.getElementById("userTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-tab]");
        if (!t) return;
        tab = t.getAttribute("data-tab");
        search.value = "";
        render();
      });
      document.getElementById("userBody").addEventListener("click", function (e) {
        var x;
        if ((x = e.target.closest("[data-view-buyer]"))) return buyerDetails(x.getAttribute("data-view-buyer"));
        if ((x = e.target.closest("[data-edit-buyer]"))) buyerForm(x.getAttribute("data-edit-buyer"));
        else if ((x = e.target.closest("[data-del-buyer]"))) deleteBuyer(x.getAttribute("data-del-buyer"));
        else if ((x = e.target.closest("[data-edit-admin]"))) adminForm(x.getAttribute("data-edit-admin"));
        else if ((x = e.target.closest("[data-del-admin]"))) deleteAdmin(x.getAttribute("data-del-admin"));
        else if ((x = e.target.closest("[data-verify-designer]"))) verifyDesigner(x.getAttribute("data-verify-designer"));
        else if ((x = e.target.closest("[data-edit-designer]"))) designerForm(x.getAttribute("data-edit-designer"));
        else if ((x = e.target.closest("[data-del-designer]"))) deleteDesigner(x.getAttribute("data-del-designer"));
      });
      addBtn.addEventListener("click", function () { if (tab === "buyers") buyerForm(null); else if (tab === "designers") designerForm(null); else adminForm(null); });
      [search, genderFilter, designerFilter, homeFilter].forEach(function (el) { el.addEventListener("input", render); });
      if (params.get("home") && homeFilter.querySelector('option[value="' + params.get("home") + '"]')) homeFilter.value = params.get("home");

      /* Leftovers of buyers deleted before the clean delete existed (designs, notifications, owner links
         that point to a buyer ID that no longer exists): remove them once, so a reused ID starts empty. */
      (function cleanOrphans() {
        if (URH.isPreview && URH.isPreview()) return;   // preview mode never saves
        var all = db(), ids = {}, changed = false;
        all.BUYER.forEach(function (b) { ids[b.buyerID] = 1; });
        var keep = function (x) { return ids[x.buyerID]; };
        ["CUSTOMIZATION", "NOTIFICATION"].forEach(function (t) {
          var before = (all[t] || []).length;
          all[t] = (all[t] || []).filter(keep);
          if (all[t].length !== before) changed = true;
        });
        Object.keys(all.UNIT_OWNERS || {}).forEach(function (k) {
          var r = all.UNIT_OWNERS[k];
          if (r && r.buyerID && !ids[r.buyerID]) { delete r.buyerID; changed = true; }
        });
        if (changed) URH_DB.save(all);
      })();
      render();
      if (params.get("new") === "buyer" && !sc.designersOnly) buyerForm(null);
      if (params.get("new") === "admin" && !sc.designersOnly) adminForm(null);
      if (params.get("new") === "designer") designerForm(null);
      if (params.get("verify") && URH_DB.getDesigner(params.get("verify"))) verifyDesigner(params.get("verify"));
    });
  </script>
</body>
</html>
