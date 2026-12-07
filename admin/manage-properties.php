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
  <title>Manage Properties | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="properties" data-adm-title="Manage Properties">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <section class="adm-panel">
          <div class="adm-panel-head">
            <div>
              <h2>Property Listings</h2>
              <p>Add, edit and delete properties, their construction stage, prices (incl. SST) and how many units are still available (FR6).</p>
            </div>
          </div>

          <div class="adm-toolbar">
            <div class="adm-search">
              <i class="fas fa-magnifying-glass"></i>
              <input type="search" class="adm-input" id="propSearch" placeholder="Search name, location or ID" aria-label="Search properties">
            </div>
            <select class="adm-select" id="propStatusFilter" aria-label="Filter by status">
              <option value="all">All statuses</option>
              <option value="development">In Development</option>
              <option value="completed">Completed</option>
              <option value="sold-out">Sold Out</option>
            </select>
            <select class="adm-select" id="propTypeFilter" aria-label="Filter by type">
              <option value="all">All types</option>
            </select>
            <button type="button" class="urh-btn" id="addPropBtn"><i class="fas fa-plus"></i> Add Property</button>
          </div>

          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Price (incl. SST)</th>
                  <th>Units</th>
                  <th>Stage &amp; status</th>
                  <th class="t-right">Actions</th>
                </tr>
              </thead>
              <tbody id="propBody"></tbody>
            </table>
          </div>
          <div class="adm-table-foot"><span id="propCount"></span><span><i class="fas fa-receipt"></i> All prices include SST.</span></div>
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
      var STAGES = ["In Development", "Completed"];
      function statusKey(p) {
        var pr = URH_DB.pricing(p);
        return pr.soldOut ? "sold-out" : (p.propertyStage === "In Development" ? "development" : "completed");
      }
      var PAGES = ["anggerik-park.php", "angsana-park.php", "dahlia-idaman.php", "mawar-idaman.php",
                   "melati-idaman.php", "melur-idaman.php", "orchid-park.php", "seroja-park.php"];

      var search = document.getElementById("propSearch");
      var statusFilter = document.getElementById("propStatusFilter");
      var typeFilter = document.getElementById("propTypeFilter");

      function db() { return URH_DB.get(); }

      function distinct(key) {
        var seen = {};
        db().PROPERTIES.forEach(function (p) { if (p[key]) seen[p[key]] = true; });
        return Object.keys(seen).sort();
      }

      function fillTypeFilter() {
        var current = typeFilter.value;
        typeFilter.innerHTML = '<option value="all">All types</option>' +
          distinct("propertyType").map(function (t) { return "<option>" + esc(t) + "</option>"; }).join("");
        typeFilter.value = Array.prototype.some.call(typeFilter.options, function (o) { return o.value === current; }) ? current : "all";
      }

      function bookingCount(id) {
        return db().BOOKINGS.filter(function (b) { return b.propertyID === id; }).length;
      }

      /* ------------------------------------------------------------ table */
      function lotCell(p) {
        var pr = URH_DB.pricing(p);
        var tot = pr.total, av = pr.available;
        var pct = tot ? Math.round(av / tot * 100) : 0;
        var word = p.propertyStage === "In Development" ? "booked" : "owned";
        return '<div class="adm-bar-label" style="margin-bottom:6px"><span class="t-strong">' + av + " of " + tot + " left</span><span>" + pct + "%</span></div>" +
          '<div class="adm-bar"><i class="' + (av === 0 ? "is-coral" : (pct < 15 ? "is-sand" : "is-green")) + '" style="width:' + pct + '%"></i></div>' +
          '<span class="t-muted t-nowrap" style="display:block;margin-top:6px">' + pr.sold + " " + (pr.perTypeUnits ? "sold" : word) + "</span>" +
          (pr.perTypeUnits ? pr.options.map(function (o) {
            return '<span class="t-muted t-nowrap" style="display:block">' + esc(o.label) + ": " + o.available + " of " + o.units + " left</span>";
          }).join("") : "") +
          '<span class="t-muted t-nowrap" style="display:block;margin-top:6px" title="Unit IDs"><i class="fas fa-door-closed"></i> ' +
            URH_DB.unitPools(p).map(function (pl) { return esc(pl.code) + "-001" + (pl.total > 1 ? "–" + pl.code + "-" + ("00" + pl.total).slice(-3) : ""); }).slice(0, 3).join(", ") +
            (URH_DB.unitPools(p).length > 3 ? " …" : "") + "</span>";
      }

      /** All units of a property, coloured by status (Available / Sold / held by a booking). */
      function showUnits(id) {
        var p = URH_DB.getProperty(id), units = URH_DB.unitsOf(id), all = db();
        var pools = URH_DB.unitPools(p);
        var cnt = function (f) { return units.filter(f).length; };
        var body = '<div class="adm-unit-legend"><span class="is-av">Available ' + cnt(function (u) { return u.unitStatus === "Available"; }) + "</span>" +
          '<span class="is-bk">Booked through UrHome ' + cnt(function (u) { return !!u.bookingID; }) + "</span>" +
          '<span class="is-sold">Sold in 2026 ' + cnt(function (u) { return u.unitStatus === "Sold" && !u.bookingID; }) + "</span></div>" +
          pools.map(function (pl) {
            var rows = units.filter(function (u) { return u.unitID.indexOf(pl.code + "-") === 0; });
            return '<h4 class="adm-unit-head">' + esc(pl.code) + " · " + esc(pl.type || "Units") + ' <small>' + rows.filter(function (u) { return u.unitStatus === "Available"; }).length + " of " + rows.length + " available</small></h4>" +
              '<div class="adm-unit-grid">' + rows.map(function (u) {
                var bk = u.bookingID ? all.BOOKINGS.find(function (x) { return x.bookingID === u.bookingID; }) : null;
                var buyer = bk ? URH_DB.getBuyer(bk.buyerID) : null;
                var who = u.ownerName ? u.ownerName + (u.jointOwnerName ? " & " + u.jointOwnerName : "") : "";
                var tip = u.unitID + " · " + (u.bookingID ? "Booked: " + u.bookingID + (who ? " (" + who + ")" : "") : u.unitStatus === "Sold" ? "Sold in 2026" + (who ? ": " + who : "") : "Available") + " · " + URH.formatRM(u.unitPrice);
                return '<span class="adm-unit ' + (u.bookingID ? "is-bk" : u.unitStatus === "Sold" ? "is-sold" : "is-av") + '" title="' + esc(tip) + '">' + esc(u.unitID) +
                  (u.bookingID ? "<small>" + esc(u.bookingID) + "</small>" : "") + "</span>";
              }).join("") + "</div>";
          }).join("");
        /* Owners: booked through UrHome UrFuture (from the booking) or sold in 2026 (owner register) */
        var owners = units.filter(function (u) { return u.ownerName; });
        body += '<h4 class="adm-unit-head">Owners <small>' + owners.length + " named of " + cnt(function (u) { return u.unitStatus === "Sold"; }) + " sold</small></h4>" +
          (owners.length
            ? '<div class="adm-table-wrap"><table class="adm-table adm-owner-table"><thead><tr><th>Unit</th><th>Owner</th><th>Joint owner</th><th>Email</th><th>Bought</th><th>Through</th><th>Proof</th></tr></thead><tbody>' +
              owners.map(function (u) {
                var bk = u.bookingID ? all.BOOKINGS.find(function (x) { return x.bookingID === u.bookingID; }) : null;
                var docs = URH_DB.ownershipDocs(u.unitID);
                return "<tr>" +
                  '<td data-label="Unit" class="t-id t-nowrap">' + esc(u.unitID) + "</td>" +
                  '<td data-label="Owner" class="t-strong">' + esc(u.ownerName) + "</td>" +
                  '<td data-label="Joint owner">' + (u.jointOwnerName ? esc(u.jointOwnerName) : '<span class="t-muted">-</span>') + "</td>" +
                  '<td data-label="Email" class="adm-owner-email">' + esc(u.ownerEmail || "-") + "</td>" +
                  '<td data-label="Bought" class="t-nowrap">' + esc(u.purchaseYear || "-") + "</td>" +
                  '<td data-label="Through"><span class="adm-owner-via">' + (bk
                    ? '<span class="urh-tag"><i class="fas fa-receipt"></i> ' + esc(bk.bookingID) + "</span>" + '<span class="urh-tag"><i class="far fa-user"></i> ' + esc(bk.buyerID) + "</span>"
                    : '<span class="t-muted">2026 sale</span>' + (u.ownerBuyerID ? '<span class="urh-tag"><i class="far fa-user"></i> ' + esc(u.ownerBuyerID) + "</span>" : "")) + "</span></td>" +
                  '<td data-label="Proof"><span class="adm-owner-docs">' + (docs.map(function (d) {
                    return '<a href="../' + esc(d.file) + '" target="_blank" rel="noopener" title="' + esc(d.label) + '"><i class="fas fa-file-pdf"></i> ' + esc(d.docType.toUpperCase()) + "</a>";
                  }).join("") || (bk ? '<span class="t-muted">Booking ' + esc(bk.bookingID) + "</span>" : '<span class="t-muted">-</span>')) + "</span></td>" +
                "</tr>";
              }).join("") + "</tbody></table></div>"
            : '<p class="t-muted" style="margin:0">No owner names yet. Units bought through UrHome show their buyer here once the booking is confirmed.</p>');
        URHDash.openModal({
          title: p.propertyName + " units",
          subtitle: units.length + " units · IDs start with " + (p.unit_prefix || "") + " · a unit is given to a booking when the admin confirms it",
          body: body,
          size: "xl",
          foot: '<button type="button" class="urh-btn urh-btn--sm" data-adm-close>Close</button>'
        });
      }

      function priceCell(p) {
        var pr = URH_DB.pricing(p);
        var many = pr.basis === "type" && pr.options.length > 4;
        var rows = pr.basis === "single"
          ? '<span class="t-strong t-nowrap">' + esc(URH.formatRM(pr.from)) + "</span>"
          : many
          ? '<span class="t-strong t-nowrap">' + esc(URH.formatRM(pr.from)) + " – " + esc(URH.formatRM(Math.max.apply(null, pr.options.map(function (o) { return Number(o.price); })))) + "</span>" +
            '<span class="t-muted" style="display:block">' + pr.options.length + " unit types: " + pr.options.map(function (o) { return esc(o.label.replace(/^Type /, "")); }).join(", ") + "</span>"
          : pr.options.map(function (o) {
              return '<span class="t-nowrap" style="display:block"><span class="t-muted">' + esc(o.label) + ":</span> <strong>" + esc(URH.formatRM(o.price)) + "</strong>" +
                (o.current ? ' <span class="adm-chip" style="padding:1px 8px">now</span>' : "") + "</span>";
            }).join("");
        var chips = pr.basis === "type" ? "" : '<div class="adm-chips" style="margin-top:6px">' + (p.propertyLotSizeOption || []).map(function (s) { return '<span class="adm-chip">' + esc(s) + "</span>"; }).join("") + "</div>";
        return rows + chips;
      }

      function stageCell(p) {
        var dev = p.propertyStage === "In Development";
        var pr = URH_DB.pricing(p);
        return '<span class="urh-status ' + (dev ? "urh-status--development" : "urh-status--completed") + '">' + (dev ? "In Development" : "Completed") + "</span><br>" +
          '<span class="urh-status ' + (pr.soldOut ? "urh-status--sold-out" : "urh-status--available") + '" style="margin-top:6px">' + (pr.soldOut ? "Sold Out" : "Available") + "</span>";
      }

      var sortByLots = new URLSearchParams(location.search).get("sort") === "lots";
      /* Admin role: Property Admins manage only their own properties; only the Head Admin adds, deletes or reassigns */
      var sc = URHDash.scope || URH_DB.adminScope(URHDash.admin);
      if (!sc.canAddProperty) document.getElementById("addPropBtn").remove();
      function render() {
        var rows = db().PROPERTIES.slice().sort(function (a, b) {
          return sortByLots ? Number(b.propertyAvailableLots || 0) - Number(a.propertyAvailableLots || 0) : 0;
        }).filter(function (p) {
          return sc.ownsProperty(p.propertyID) && (statusFilter.value === "all" || statusKey(p) === statusFilter.value) &&
                 (typeFilter.value === "all" || p.propertyType === typeFilter.value) &&
                 URHDash.matches(search.value, [p.propertyID, p.propertyName, p.propertyLocation, p.propertyType]);
        });

        document.getElementById("propBody").innerHTML = rows.length ? rows.map(function (p) {
          var admin = URH_DB.getAdmin(p.adminID);
          var n = bookingCount(p.propertyID);
          var thumb = p.uiLogo ? '<img src="' + esc(URH.url(p.uiLogo)) + '" alt="">' : '<i class="fas fa-house"></i>';
          return "<tr>" +
            '<td style="max-width:260px"><div class="adm-cell-prop"><span class="adm-thumb">' + thumb + "</span><span><strong>" + esc(p.propertyName) + "</strong><small>" + esc(p.propertyID) + " &middot; " + n + " booking" + (n === 1 ? "" : "s") + "</small>" +
              "<small>" + esc(p.propertyType) + " &middot; " + esc(p.propertyLocation) + "</small>" +
              (p.site_office_name ? '<small title="Site office for key collection"><i class="fas fa-key"></i> ' + esc(p.site_office_name) + (p.officer_in_charge ? " &middot; " + esc(p.officer_in_charge) : "") + "</small>" : "") +
              "</span></div></td>" +
            "<td>" + priceCell(p) + "</td>" +
            '<td style="min-width:140px">' + lotCell(p) + "</td>" +
            "<td>" + stageCell(p) + '<br><span class="t-muted t-nowrap" title="Managed by"><i class="fas fa-user-shield"></i> ' + esc(admin ? admin.adminName : p.adminID) + "</span></td>" +
            '<td><div class="adm-row-actions">' +
              (p.uiPage ? '<a class="adm-icon-btn" href="../' + esc(p.uiPage) + '" target="_blank" rel="noopener" title="Open page" aria-label="Open ' + esc(p.propertyName) + ' page"><i class="fas fa-arrow-up-right-from-square"></i></a>' : "") +
              '<button type="button" class="adm-icon-btn" data-units="' + esc(p.propertyID) + '" title="Units" aria-label="Units of ' + esc(p.propertyName) + '"><i class="fas fa-table-cells"></i></button>' +
              '<button type="button" class="adm-icon-btn" data-edit="' + esc(p.propertyID) + '" title="Edit" aria-label="Edit ' + esc(p.propertyName) + '"><i class="fas fa-pen"></i></button>' +
              (sc.head ? '<button type="button" class="adm-icon-btn is-danger" data-delete="' + esc(p.propertyID) + '" title="Delete" aria-label="Delete ' + esc(p.propertyName) + '"><i class="fas fa-trash"></i></button>' : "") +
            "</div></td>" +
          "</tr>";
        }).join("") : '<tr class="adm-empty-row"><td colspan="5"><i class="fas fa-building-circle-xmark"></i>No properties match your filters.</td></tr>';

        document.getElementById("propCount").textContent = "Showing " + rows.length + " of " + db().PROPERTIES.length + " properties";
      }

      /* ------------------------------------------------------------ form */
      function openForm(id) {
        var p = id ? URH_DB.getProperty(id) : null;
        var lots = p ? (p.propertyLotSizeOption || []).slice() : [];
        var me = URH.currentAdmin();
        var types = distinct("propertyType");
        var locations = distinct("propertyLocation");

        var body =
          '<form id="propForm" novalidate>' +
            '<div class="adm-form-grid">' +
              '<div class="adm-field"><label for="fName">Property name <span class="req">*</span></label>' +
                '<input class="adm-input" id="fName" value="' + esc(p ? p.propertyName : "") + '" placeholder="e.g. Kenanga Residence"></div>' +
              '<div class="adm-field"><label for="fId">Property ID</label>' +
                '<input class="adm-input" id="fId" readonly value="' + esc(p ? p.propertyID : URH_DB.nextId("PROPERTIES", "propertyID", "P")) + '"></div>' +

              '<div class="adm-field"><label for="fType">Property type <span class="req">*</span></label>' +
                '<input class="adm-input" id="fType" list="typeList" value="' + esc(p ? p.propertyType : "") + '" placeholder="e.g. Townhouse">' +
                '<datalist id="typeList">' + types.map(function (t) { return '<option value="' + esc(t) + '">'; }).join("") + "</datalist></div>" +
              '<div class="adm-field"><label for="fLoc">Location <span class="req">*</span></label>' +
                '<input class="adm-input" id="fLoc" list="locList" value="' + esc(p ? p.propertyLocation : "") + '" placeholder="e.g. Dengkil, Selangor">' +
                '<datalist id="locList">' + locations.map(function (t) { return '<option value="' + esc(t) + '">'; }).join("") + "</datalist></div>" +

              '<div class="adm-field"><label for="fStage">Construction stage <span class="req">*</span></label>' +
                '<select class="adm-select" id="fStage">' + STAGES.map(function (s) {
                  return "<option" + ((p ? p.propertyStage || "Completed" : "In Development") === s ? " selected" : "") + ">" + s + "</option>";
                }).join("") + "</select>" +
                '<span class="adm-hint">In Development means the homes are still under construction. Status becomes Sold Out by itself when no units are left.</span></div>' +
              '<div class="adm-field" id="fProgressWrap"><label for="fProgress">Construction progress</label>' +
                '<select class="adm-select" id="fProgress">' + URH_DB.BUILD_STAGE_NAMES.map(function (s, i) {
                  return '<option value="' + i + '"' + (Number(p && p.construction_progress !== undefined ? p.construction_progress : 0) === i ? " selected" : "") + ">" + i + ". " + s + "</option>";
                }).join("") + "</select>" +
                '<span class="adm-hint">The last stage that is finished. Buyers who signed the SPA are billed up to this stage (progress billing).</span></div>' +
              '<div class="adm-field"><label for="fBasis">How is it priced? <span class="req">*</span></label>' +
                '<select class="adm-select" id="fBasis">' +
                  '<option value="single">One price</option>' +
                  '<option value="stage">Early Booked / Booking After Finished</option>' +
                  '<option value="type">A price for each unit type (e.g. Venosa, Grandis)</option>' +
                "</select>" +
                '<span class="adm-hint">Enter every price inclusive of SST.</span></div>' +

              '<div class="adm-field" data-basis="single"><label for="fPrice">Price (RM, incl. SST) <span class="req">*</span></label>' +
                '<input class="adm-input" id="fPrice" type="number" min="1000" step="100" inputmode="numeric" value="' + esc(p ? p.propertyPrice : "") + '" placeholder="e.g. 250000"></div>' +
              '<div class="adm-field" data-basis="stage"><label for="fEarly">Early Booked price (RM, incl. SST) <span class="req">*</span></label>' +
                '<input class="adm-input" id="fEarly" type="number" min="1000" step="100" inputmode="numeric" placeholder="e.g. 250000">' +
                '<span class="adm-hint">Charged while the property is In Development.</span></div>' +
              '<div class="adm-field" data-basis="stage"><label for="fAfter">Booking After Finished price (RM, incl. SST) <span class="req">*</span></label>' +
                '<input class="adm-input" id="fAfter" type="number" min="1000" step="100" inputmode="numeric" placeholder="e.g. 300000">' +
                '<span class="adm-hint">Charged once the property is Completed.</span></div>' +

              '<div class="adm-field" data-basis="single stage type-shared"><label for="fTotal">Total units <span class="req">*</span></label>' +
                '<input class="adm-input" id="fTotal" type="number" min="1" step="1" inputmode="numeric" value="' + esc(p ? p.propertyTotalLots : "") + '" placeholder="e.g. 50"></div>' +
              '<div class="adm-field" data-basis="single stage type-shared"><label for="fTaken" id="fTakenLabel">Units booked / owned <span class="req">*</span></label>' +
                '<input class="adm-input" id="fTaken" type="number" min="0" step="1" inputmode="numeric" value="' + esc(p ? Number(p.propertyTotalLots || 0) - Number(p.propertyAvailableLots || 0) : "") + '" placeholder="e.g. 25">' +
                '<span class="adm-hint" id="fLeftHint">Goes up by one each time you confirm a booking.</span></div>' +

              '<div class="adm-field is-full" data-basis="type"><span class="adm-label" id="typeLabel">Unit types <span class="req">*</span></span>' +
                '<div class="adm-table-wrap" style="margin:0"><table class="adm-table dash-type-table" aria-labelledby="typeLabel"><thead><tr><th>Type</th><th>Price (RM, incl. SST)</th><th>Units</th><th>Sold</th><th></th></tr></thead>' +
                '<tbody id="typeRows"></tbody></table></div>' +
                '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="addTypeRow" style="margin-top:10px;align-self:flex-start"><i class="fas fa-plus"></i> Add unit type</button>' +
                '<label class="urh-check" style="margin-top:10px"><input type="checkbox" id="fPerType"> <span>Count units separately for each type (e.g. 50 Type A, 50 Type A1)</span></label>' +
                '<span class="adm-hint">Buyers choose one of these types when they book. Units left = Units − Sold.</span></div>' +

              '<div class="adm-field is-full" data-basis="single stage"><span class="adm-label" id="lotLabel">Unit types <span class="req">*</span></span>' +
                '<div class="adm-taginput" id="lotBox" role="group" aria-labelledby="lotLabel">' +
                  '<span class="adm-chips" id="lotChips"></span>' +
                  '<input id="lotInput" placeholder="Type a unit type, e.g. Type A or Venosa, then press Enter" aria-label="Add unit type">' +
                "</div>" +
                '<span class="adm-hint">Buyers choose one of these types when they book (FR3).</span></div>' +

              '<div class="adm-field is-full"><span class="adm-label" style="margin-top:6px"><i class="fas fa-key" style="margin-right:6px"></i>Site office for key collection</span>' +
                '<span class="adm-hint" style="margin-top:0">Buyers meet here to collect their keys. It is printed on the Key Collection Pass.</span></div>' +
              '<div class="adm-field"><label for="fOffice">Site office name <span class="req">*</span></label>' +
                '<input class="adm-input" id="fOffice" value="' + esc(p ? p.site_office_name || "" : "") + '" placeholder="e.g. Kenanga Residence Site Office"></div>' +
              '<div class="adm-field"><label for="fOfficer">Officer-in-Charge <span class="req">*</span></label>' +
                '<input class="adm-input" id="fOfficer" value="' + esc(p ? p.officer_in_charge || "" : "") + '" placeholder="e.g. Encik Hafiz"></div>' +
              '<div class="adm-field is-full"><label for="fOfficeAddr">Site office address <span class="req">*</span></label>' +
                '<input class="adm-input" id="fOfficeAddr" value="' + esc(p ? p.site_office_address || "" : "") + '" placeholder="e.g. Jalan Kenanga 1, 43800 Dengkil, Selangor"></div>' +
              '<div class="adm-field"><label for="fAdmin">Managed by</label>' +
                '<select class="adm-select" id="fAdmin"' + (sc.head ? "" : " disabled") + ">" + db().ADMIN.filter(function (a) {
                  return URH_DB.adminRole(a) !== "Customization Admin";   // properties go to a Property Admin (or the Head Admin)
                }).map(function (a) {
                  var sel = (p ? p.adminID : (me ? me.adminID : "")) === a.adminID;
                  return '<option value="' + esc(a.adminID) + '"' + (sel ? " selected" : "") + ">" + esc(a.adminName + " (" + URH_DB.adminRole(a) + ")") + "</option>";
                }).join("") + "</select>" + (sc.head ? "" : '<span class="adm-hint">Only the Head Admin can move a property to another admin.</span>') + "</div>" +
              '<div class="adm-field"><label for="fPage">Detail page</label>' +
                '<select class="adm-select" id="fPage"><option value="">No page yet</option>' + PAGES.map(function (pg) {
                  return '<option value="' + pg + '"' + (p && p.uiPage === pg ? " selected" : "") + ">" + pg + "</option>";
                }).join("") + "</select>" +
                '<span class="adm-hint">Links the listing to its existing property page.</span></div>' +
            "</div>" +
          "</form>";

        var m = URHDash.openModal({
          title: p ? "Edit " + p.propertyName : "Add a new property",
          subtitle: p ? "Update listing details, stage, prices (incl. SST) and units." : "New listings appear to buyers once saved.",
          body: body,
          foot: '<button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-close>Cancel</button>' +
                '<button type="submit" form="propForm" class="urh-btn urh-btn--sm"><i class="fas fa-floppy-disk"></i> ' + (p ? "Save changes" : "Add property") + "</button>"
        });

        var form = m.el.querySelector("#propForm");
        var basisSel = form.querySelector("#fBasis");
        var pr0 = p ? URH_DB.pricing(p) : { basis: "single", options: [] };
        basisSel.value = pr0.basis;
        if (pr0.basis === "stage") {
          var early = pr0.options.find(function (o) { return o.appliesTo === "In Development"; }) || pr0.options[0];
          var after = pr0.options.find(function (o) { return o.appliesTo === "Completed"; }) || pr0.options[1] || {};
          form.querySelector("#fEarly").value = early ? early.price : "";
          form.querySelector("#fAfter").value = after.price || "";
        }
        var typeRows = pr0.basis === "type" ? pr0.options.map(function (o) { return { label: o.label, price: o.price, units: o.units != null ? o.units : "", sold: o.sold != null ? o.sold : 0 }; })
                                             : [{ label: "Type A", price: "", units: "", sold: 0 }];
        function drawTypes() {
          form.querySelector("#typeRows").innerHTML = typeRows.map(function (r, i) {
            return "<tr>" +
              '<td><input class="adm-input" data-t="label" data-i="' + i + '" value="' + esc(r.label) + '" aria-label="Type name" style="width:110px"></td>' +
              '<td><input class="adm-input" data-t="price" data-i="' + i + '" type="number" min="1000" step="100" value="' + esc(r.price) + '" aria-label="Price for ' + esc(r.label) + '" style="width:130px"></td>' +
              '<td><input class="adm-input" data-t="units" data-i="' + i + '" type="number" min="1" step="1" value="' + esc(r.units) + '" aria-label="Units of ' + esc(r.label) + '" style="width:72px"></td>' +
              '<td><input class="adm-input" data-t="sold" data-i="' + i + '" type="number" min="0" step="1" value="' + esc(r.sold) + '" aria-label="Sold units of ' + esc(r.label) + '" style="width:72px"></td>' +
              '<td>' + (typeRows.length > 1 ? '<button type="button" class="adm-icon-btn is-danger" data-del-type="' + i + '" aria-label="Remove ' + esc(r.label) + '"><i class="fas fa-xmark"></i></button>' : "") + "</td>" +
            "</tr>";
          }).join("");
        }
        form.querySelector("#typeRows").addEventListener("input", function (e) {
          var el = e.target.closest("[data-t]");
          if (el) typeRows[Number(el.getAttribute("data-i"))][el.getAttribute("data-t")] = el.value;
        });
        form.querySelector("#typeRows").addEventListener("click", function (e) {
          var b = e.target.closest("[data-del-type]");
          if (!b) return;
          typeRows.splice(Number(b.getAttribute("data-del-type")), 1);
          drawTypes();
          showBasis();
        });
        form.querySelector("#addTypeRow").addEventListener("click", function () {
          typeRows.push({ label: "Type " + String.fromCharCode(65 + typeRows.length), price: "", units: "", sold: 0 });
          drawTypes();
          showBasis();
        });
        var perType = form.querySelector("#fPerType");
        perType.checked = pr0.basis === "type" ? !!pr0.perTypeUnits : false;
        function showBasis() {
          var b = basisSel.value;
          var key = b === "type" && !perType.checked ? "type-shared" : b;
          form.querySelectorAll("[data-basis]").forEach(function (el) {
            var keys = el.getAttribute("data-basis").split(" ");
            el.hidden = keys.indexOf(b) === -1 && keys.indexOf(key) === -1;
          });
          form.querySelectorAll('#typeRows [data-t="units"], #typeRows [data-t="sold"]').forEach(function (i) { i.closest("td").hidden = !perType.checked; });
          form.querySelectorAll(".dash-type-table th").forEach(function (th, i) { if (i === 2 || i === 3) th.hidden = !perType.checked; });
          var dev = form.querySelector("#fStage").value === "In Development";
          form.querySelector("#fProgressWrap").hidden = !dev;
          form.querySelector("#fTakenLabel").innerHTML = (dev ? "Units booked" : "Units owned") + ' <span class="req">*</span>';
        }
        basisSel.addEventListener("change", showBasis);
        perType.addEventListener("change", showBasis);
        form.querySelector("#fStage").addEventListener("change", showBasis);
        drawTypes();
        showBasis();
        var chipBox = m.el.querySelector("#lotChips");
        var lotInput = m.el.querySelector("#lotInput");

        function drawChips() {
          chipBox.innerHTML = lots.map(function (s, i) {
            return '<span class="adm-chip">' + esc(s) + '<button type="button" data-remove="' + i + '" aria-label="Remove ' + esc(s) + '"><i class="fas fa-xmark"></i></button></span>';
          }).join("");
        }
        function addLot() {
          var v = lotInput.value.replace(/,+$/, "").trim();
          if (v && lots.indexOf(v) === -1) lots.push(v);
          lotInput.value = "";
          drawChips();
        }
        drawChips();
        lotInput.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addLot(); }
          else if (e.key === "Backspace" && !lotInput.value && lots.length) { lots.pop(); drawChips(); }
        });
        lotInput.addEventListener("blur", addLot);
        chipBox.addEventListener("click", function (e) {
          var b = e.target.closest("[data-remove]");
          if (!b) return;
          lots.splice(Number(b.getAttribute("data-remove")), 1);
          drawChips();
        });

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          addLot();
          URHDash.clearErrors(form);
          var name = form.querySelector("#fName"), type = form.querySelector("#fType"),
              loc = form.querySelector("#fLoc"), price = form.querySelector("#fPrice");
          var basis = basisSel.value;
          var ok = true;
          if (!name.value.trim()) ok = URHDash.fieldError(name, "Enter the property name.");
          else if (db().PROPERTIES.some(function (x) { return x.propertyName.toLowerCase() === name.value.trim().toLowerCase() && (!p || x.propertyID !== p.propertyID); })) {
            ok = URHDash.fieldError(name, "A property with this name already exists.");
          }
          if (!type.value.trim()) ok = URHDash.fieldError(type, "Enter the property type.");
          if (!loc.value.trim()) ok = URHDash.fieldError(loc, "Enter the location.");
          ["fOffice", "fOfficer", "fOfficeAddr"].forEach(function (fid) {
            var el = form.querySelector("#" + fid);
            if (!el.value.trim()) ok = URHDash.fieldError(el, { fOffice: "Enter the site office name.", fOfficer: "Enter the Officer-in-Charge.", fOfficeAddr: "Enter the site office address." }[fid]);
          });
          var total = form.querySelector("#fTotal"), taken = form.querySelector("#fTaken");
          var early = form.querySelector("#fEarly"), after = form.querySelector("#fAfter");
          var options = [], fromPrice = 0, totalUnits = 0, leftUnits = 0;
          if (basis === "single" && (!price.value || Number(price.value) < 1000)) ok = URHDash.fieldError(price, "Enter a price of at least RM 1,000.");
          if (basis === "stage") {
            if (!early.value || Number(early.value) < 1000) ok = URHDash.fieldError(early, "Enter the Early Booked price.");
            if (!after.value || Number(after.value) < 1000) ok = URHDash.fieldError(after, "Enter the Booking After Finished price.");
          }
          var shared = basis !== "type" || !perType.checked;
          if (shared) {
            if (!total.value || Number(total.value) < 1) ok = URHDash.fieldError(total, "Enter the total number of units.");
            if (taken.value === "" || Number(taken.value) < 0) ok = URHDash.fieldError(taken, "Enter how many units are already booked or owned.");
            else if (Number(taken.value) > Number(total.value)) ok = URHDash.fieldError(taken, "This can't be more than the total units.");
            if (basis !== "type" && !lots.length) {
              form.querySelector("#lotBox").classList.add("is-invalid");
              ok = URHDash.fieldError(lotInput, "Add at least one unit type.");
            }
          }
          if (basis === "type") {
            var seenType = {};
            typeRows.forEach(function (r, i) {
              var row = form.querySelectorAll("#typeRows tr")[i];
              var lab = String(r.label || "").trim();
              if (!lab || seenType[lab.toLowerCase()]) ok = URHDash.fieldError(row.querySelector('[data-t="label"]'), lab ? "Each type needs a different name." : "Enter the type name.");
              seenType[lab.toLowerCase()] = true;
              if (!r.price || Number(r.price) < 1000) ok = URHDash.fieldError(row.querySelector('[data-t="price"]'), "Enter the price.");
              if (perType.checked && (!r.units || Number(r.units) < 1)) ok = URHDash.fieldError(row.querySelector('[data-t="units"]'), "Enter the units.");
              if (perType.checked && (r.sold === "" || Number(r.sold) < 0 || Number(r.sold) > Number(r.units))) ok = URHDash.fieldError(row.querySelector('[data-t="sold"]'), "0 to units.");
            });
          }
          if (!ok) return;

          if (basis === "type") {
            options = typeRows.map(function (r) {
              var o = { label: String(r.label).trim(), price: Number(r.price) };
              if (perType.checked) { o.units = Number(r.units); o.sold = Number(r.sold); }
              return o;
            });
            fromPrice = Math.min.apply(null, options.map(function (o) { return o.price; }));
            lots = options.map(function (o) { return o.label; });
          } else if (basis === "stage") {
            options = [
              { label: "Early Booked", price: Number(early.value), appliesTo: "In Development", note: "Book while under construction" },
              { label: "Booking After Finished", price: Number(after.value), appliesTo: "Completed", note: "Book after construction is finished" }
            ];
            fromPrice = Math.min(options[0].price, options[1].price);
          } else {
            fromPrice = Number(price.value);
          }
          if (shared) {
            totalUnits = Number(total.value);
            leftUnits = totalUnits - Number(taken.value);
          }

          var all = db();
          var record = {
            propertyStatus: "Available",
            propertyID: form.querySelector("#fId").value,
            propertyName: name.value.trim(),
            propertyType: type.value.trim(),
            propertyLocation: loc.value.trim(),
            propertyPrice: fromPrice,
            propertyLotSizeOption: lots,
            propertyStage: form.querySelector("#fStage").value,
            construction_progress: form.querySelector("#fStage").value === "In Development" ? Number(form.querySelector("#fProgress").value) : 8,
            propertyPriceBasis: basis,
            propertyPriceOptions: options,
            propertyTotalLots: totalUnits,
            propertyAvailableLots: leftUnits,
            adminID: form.querySelector("#fAdmin").value,
            uiPage: form.querySelector("#fPage").value,
            site_office_name: form.querySelector("#fOffice").value.trim(),
            site_office_address: form.querySelector("#fOfficeAddr").value.trim(),
            officer_in_charge: form.querySelector("#fOfficer").value.trim(),
            uiLogo: p ? p.uiLogo : ""
          };
          URH_DB.syncUnits(record);   // totals for unit types + Available / Sold Out
          if (p) {
            var idx = all.PROPERTIES.findIndex(function (x) { return x.propertyID === p.propertyID; });
            all.PROPERTIES[idx] = Object.assign({}, all.PROPERTIES[idx], record);
          } else {
            all.PROPERTIES.push(record);
          }
          URH_DB.save(all);
          m.close();
          fillTypeFilter();
          render();
          URHDash.toast(p ? record.propertyName + " updated." : record.propertyName + " added to listings.");
        });
      }

      /* ------------------------------------------------------------ delete */
      function remove(id) {
        var p = URH_DB.getProperty(id);
        if (!p) return;
        var n = bookingCount(id);
        if (n > 0) {
          URHDash.confirm({
            tone: "info",
            title: "Can't delete " + p.propertyName,
            message: n + " booking" + (n === 1 ? " is" : "s are") + " linked to this property. To stop new bookings, edit it and set the units booked / owned to the total so it shows as Sold Out.",
            confirmText: "Edit property",
          }).then(function (yes) { if (yes) openForm(id); });
          return;
        }
        URHDash.confirm({
          title: "Delete " + p.propertyName + "?",
          message: "This removes the listing (" + p.propertyID + ") and its unit types. This can't be undone.",
          confirmText: "Delete property"
        }).then(function (yes) {
          if (!yes) return;
          var all = db();
          all.PROPERTIES = all.PROPERTIES.filter(function (x) { return x.propertyID !== id; });
          URH_DB.save(all);
          fillTypeFilter();
          render();
          URHDash.toast(p.propertyName + " deleted.");
        });
      }

      /* ------------------------------------------------------------ events */
      document.getElementById("propBody").addEventListener("click", function (e) {
        var un = e.target.closest("[data-units]");
        if (un) return showUnits(un.getAttribute("data-units"));
        var edit = e.target.closest("[data-edit]");
        var del = e.target.closest("[data-delete]");
        if (edit) openForm(edit.getAttribute("data-edit"));
        if (del) remove(del.getAttribute("data-delete"));
      });
      var addBtn = document.getElementById("addPropBtn");
      if (addBtn) addBtn.addEventListener("click", function () { openForm(null); });
      [search, statusFilter, typeFilter].forEach(function (el) { el.addEventListener("input", render); });

      fillTypeFilter();
      render();
      if (new URLSearchParams(location.search).get("new") === "1" && sc.canAddProperty) openForm(null);
    });
  </script>
</body>
</html>
