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
  <title>Schema &amp; Data Preview | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="dev" data-adm-title="Schema &amp; Data Preview">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-stack">

          <div class="adm-note">
            <i class="fas fa-flask"></i>
            <div>
              <strong>Developer tools for demos and testing.</strong>
              This page shows the planned MySQL tables from the proposal ERD, the sample records the interface is using right now,
              and controls to reset or switch accounts. All of this data lives in this browser until the PHP + MySQL backend is built.
            </div>
          </div>

          <!-- ============================ Entity explorer ============================ -->
          <section class="adm-panel" aria-labelledby="entHead">
            <div class="adm-panel-head">
              <div>
                <h2 id="entHead">Entities</h2>
                <p id="entDesc">Planned tables and their current mock records.</p>
              </div>
              <div class="adm-tabs" role="tablist" aria-label="Entity" id="entTabs"></div>
            </div>

            <div class="adm-toolbar" style="justify-content:space-between">
              <div class="adm-inline" style="display:flex;gap:20px;flex-wrap:wrap">
                <label class="adm-switch"><input type="checkbox" id="swExt"><span class="adm-switch-track"></span>Show designer extension tables</label>
                <label class="adm-switch"><input type="checkbox" id="swUi"><span class="adm-switch-track"></span>Show UI-only helper fields</label>
              </div>
              <div class="adm-tabs" role="tablist" aria-label="Record view" id="viewTabs">
                <button type="button" class="adm-tab is-active" data-view="table"><i class="fas fa-table"></i> Table</button>
                <button type="button" class="adm-tab" data-view="json"><i class="fas fa-code"></i> JSON</button>
              </div>
            </div>

            <h3 class="urh-eyebrow" style="margin:4px 0 10px">Schema</h3>
            <div class="adm-table-wrap">
              <table class="adm-table" style="min-width:640px">
                <thead><tr><th>Field</th><th>Planned type</th><th>Key</th><th>Null</th><th>Notes</th></tr></thead>
                <tbody id="schemaBody"></tbody>
              </table>
            </div>

            <h3 class="urh-eyebrow adm-section-gap" style="margin-bottom:10px" id="recHead">Records</h3>
            <div id="records"></div>
            <div class="adm-table-foot"><span id="recCount"></span><span><i class="fas fa-lock"></i> Passwords are masked here.</span></div>
          </section>

          <div class="adm-grid-2">
            <!-- ============================ Relationships ============================ -->
            <section class="adm-panel" aria-labelledby="relHead">
              <div class="adm-panel-head">
                <div><h2 id="relHead">Relationships</h2><p>From the ERD (Figure 3.3) in the proposal.</p></div>
              </div>
              <div class="adm-rel-list" id="relList"></div>
            </section>

            <!-- ============================ Session / state ============================ -->
            <section class="adm-panel" aria-labelledby="stateHead">
              <div class="adm-panel-head">
                <div><h2 id="stateHead">Session &amp; State</h2><p>What the interface remembers in this browser.</p></div>
                <button type="button" class="adm-icon-btn" id="stateRefresh" title="Refresh" aria-label="Refresh session and state"><i class="fas fa-rotate"></i></button>
              </div>
              <pre class="adm-code adm-code--sm" id="stateJson"></pre>
              <table class="adm-kv adm-section-gap" id="storageTable"></table>
            </section>
          </div>

          <!-- ============================ SQL ============================ -->
          <section class="adm-panel" aria-labelledby="sqlHead">
            <div class="adm-panel-head">
              <div><h2 id="sqlHead">SQL Preview</h2><p>Generated from the schema above, ready for phpMyAdmin when you start the backend.</p></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="sqlCopy"><i class="far fa-copy"></i> Copy</button>
                <button type="button" class="urh-btn urh-btn--sm" id="sqlDownload"><i class="fas fa-download"></i> Download .sql</button>
              </div>
            </div>
            <div class="adm-toolbar">
              <label class="adm-switch"><input type="checkbox" id="swSqlData" checked><span class="adm-switch-track"></span>Include sample data</label>
              <label class="adm-switch"><input type="checkbox" id="swSqlExt"><span class="adm-switch-track"></span>Include designer extension tables</label>
            </div>
            <pre class="adm-code" id="sqlOut"></pre>
          </section>

          <div class="adm-grid-2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
            <!-- ============================ Test controls ============================ -->
            <section class="adm-panel" aria-labelledby="ctrlHead">
              <div class="adm-panel-head">
                <div><h2 id="ctrlHead">Test &amp; Reset Controls</h2><p>Handy during demos and usability (SUS) testing.</p></div>
              </div>
              <div class="adm-controls">
                <div class="adm-control">
                  <div><strong>Guest or logged-in test</strong><small>Switch between Guest and any account instantly, no password needed.</small></div>
                  <div class="adm-inline">
                    <select class="adm-select" id="loginAs" aria-label="Account to log in as"></select>
                    <button type="button" class="urh-btn urh-btn--sm" id="loginAsBtn">Switch</button>
                  </div>
                </div>
                <div class="adm-control">
                  <div><strong>Preview as a buyer</strong><small>Opens the View as Buyer chooser.</small></div>
                  <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" data-adm-view-as-buyer><i class="fas fa-eye"></i> View as Buyer</button>
                </div>
                <div class="adm-control">
                  <div><strong>Add a sample pending booking</strong><small>Random buyer and available property, dated today.</small></div>
                  <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="addSample"><i class="fas fa-plus"></i> Add booking</button>
                </div>
                <div class="adm-control">
                  <div><strong>Export or import data</strong><small>Save the current mock data as JSON, or load a saved file.</small></div>
                  <div class="adm-inline">
                    <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="exportJson"><i class="fas fa-file-export"></i> Export</button>
                    <label class="urh-btn urh-btn--ghost urh-btn--sm" for="importJson" style="cursor:pointer"><i class="fas fa-file-import"></i> Import</label>
                    <input type="file" id="importJson" accept="application/json,.json" hidden>
                  </div>
                </div>
                <div class="adm-control">
                  <div><strong>Delete all buyers</strong><small>Removes every buyer with their bookings, documents, designs and alerts, so testing can start again. Staff accounts, properties and settings stay.</small></div>
                  <button type="button" class="urh-btn urh-btn--danger urh-btn--sm" id="deleteBuyers"><i class="fas fa-user-xmark"></i> Delete buyers</button>
                </div>
                <div class="adm-control">
                  <div><strong>Reset demo data</strong><small>Back to the starting data: staff accounts and properties, no buyers. Admin changes are undone.</small></div>
                  <button type="button" class="urh-btn urh-btn--danger urh-btn--sm" id="resetData"><i class="fas fa-rotate-left"></i> Reset data</button>
                </div>
                <div class="adm-control">
                  <div><strong>Clear everything</strong><small>Resets data and signs everyone out, like a fresh install.</small></div>
                  <button type="button" class="urh-btn urh-btn--danger urh-btn--sm" id="clearAll"><i class="fas fa-broom"></i> Clear all</button>
                </div>
              </div>
            </section>

            <!-- ============================ Page directory ============================ -->
            <section class="adm-panel" aria-labelledby="pagesHead">
              <div class="adm-panel-head">
                <div><h2 id="pagesHead">Page Directory</h2><p>Every screen in the prototype and who can open it.</p></div>
              </div>
              <div class="adm-table-wrap">
                <table class="adm-table" style="min-width:0">
                  <thead><tr><th>Page</th><th>Access</th><th class="t-right">Open</th></tr></thead>
                  <tbody id="pagesBody"></tbody>
                </table>
              </div>
            </section>
          </div>

        </div>
      </main>
    </div>
  </div>

  <script src="../<?= urh_v('assets/js/mock-data.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/urhome-session.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/schema-def.js') ?>"></script>
  <script src="../<?= urh_v('assets/js/dashboard-ui.js') ?>"></script>
  <script>
    document.addEventListener("dash:ready", function () {
      "use strict";
      var esc = URH.escape;
      var S = URH_SCHEMA;
      var state = { entity: "BUYER", view: "table" };

      var swExt = document.getElementById("swExt");
      var swUi = document.getElementById("swUi");

      function db() { return URH_DB.get(); }
      function tables() { return S.TABLES.concat(swExt.checked ? S.EXTENSIONS : []); }
      function tableDef(name) { return tables().find(function (t) { return t.name === name; }); }

      function download(filename, text, type) {
        var blob = new Blob([text], { type: type || "text/plain" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      }

      function readStorage(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
      }

      /* ---------------------------------------------------- flattened extension rows */
      function messageRows() {
        var rows = [], n = 0;
        db().CUSTOMIZATION.forEach(function (c) {
          (c.feedback || []).forEach(function (f) {
            rows.push({ messageID: ++n, customizationID: c.customizationID, author: f.author, messageText: f.text, messageDate: f.date });
          });
        });
        return rows;
      }
      function revisionRows() {
        var rows = [], n = 0;
        db().CUSTOMIZATION.forEach(function (c) {
          (c.revisions || []).forEach(function (r) {
            rows.push({ revisionID: ++n, customizationID: c.customizationID, version: r.version, revisionNote: r.note, fileName: r.fileName, previewImages: (r.images || []).map(function (m) { return m.label; }).join(", "), revisionDate: r.date });
          });
        });
        return rows;
      }
      function priceRows() {
        var rows = [], n = 0;
        db().PROPERTIES.forEach(function (p) {
          (p.propertyPriceOptions || []).forEach(function (o) {
            rows.push({ priceID: ++n, propertyID: p.propertyID, priceLabel: o.label, priceAmount: o.price, appliesTo: o.appliesTo || null,
                        unitCount: o.units != null ? o.units : null, unitsSold: o.sold != null ? o.sold : null });
          });
        });
        return rows;
      }
      function extraRows(name) {
        if (name === "PROPERTY_PRICE") return priceRows();
        return name === "REVIEW_MESSAGE" ? messageRows() : (name === "DESIGN_REVISION" ? revisionRows() : []);
      }

      function rowsFor(t) { return t.store ? db()[t.store] : extraRows(t.name); }

      /* ---------------------------------------------------- entity explorer */
      function renderTabs() {
        if (!tableDef(state.entity)) state.entity = "BUYER";
        var all = db();
        document.getElementById("entTabs").innerHTML = tables().map(function (t) {
          var n = t.store ? (all[t.store] || []).length : extraRows(t.name).length;
          var on = t.name === state.entity;
          return '<button type="button" role="tab" class="adm-tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-entity="' + t.name + '"><i class="' + t.icon + '"></i> ' + t.name + " <b>" + n + "</b></button>";
        }).join("");
      }

      function keyBadge(c) {
        if (!c.key) return "";
        return '<span class="adm-key adm-key--' + c.key.toLowerCase() + '" title="' + (c.key === "PK" ? "Primary key" : c.key === "FK" ? "Foreign key to " + esc(c.ref) : "Unique") + '">' + c.key + "</span>" +
          (c.ref ? ' <span class="t-muted">' + esc(c.ref) + "</span>" : "");
      }

      function display(v, colName) {
        if (/password/i.test(colName)) return v ? "&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;" : '<span class="t-muted">-</span>';
        if (Array.isArray(v)) return v.map(function (x) { return '<span class="adm-chip">' + esc(x) + "</span>"; }).join(" ");
        if (colName === "uiPhoto" && v) return '<span class="urh-tag">image ' + Math.round(v.length / 1024) + " KB</span>";
        if (v === "" || v === null || v === undefined) return '<span class="t-muted">NULL</span>';
        return esc(v);
      }

      function renderEntity() {
        renderTabs();
        var t = tableDef(state.entity);
        var rows = rowsFor(t);
        document.getElementById("entDesc").textContent = t.desc + (t.inErd ? "" : "  (Not part of the CSP600 ERD.)");

        document.getElementById("schemaBody").innerHTML = t.columns.map(function (c) {
          return '<tr><td class="t-strong">' + esc(c.name) + '</td><td class="t-id">' + esc(c.type) + "</td><td>" + keyBadge(c) + "</td>" +
            "<td>" + (c.nullable ? "Yes" : "No") + '</td><td class="t-muted">' + esc(c.desc) + "</td></tr>";
        }).join("");

        // Columns for records: schema columns + optional ui* helpers
        var cols = t.columns.map(function (c) { return c.name; });
        if (swUi.checked) {
          rows.forEach(function (r) {
            Object.keys(r).forEach(function (k) { if (/^ui/.test(k) && cols.indexOf(k) === -1) cols.push(k); });
          });
        }

        var box = document.getElementById("records");
        if (state.view === "json") {
          var clean = rows.map(function (r) {
            var o = {};
            cols.forEach(function (k) {
              var v = r[k];
              if (/password/i.test(k) && v) v = "********";
              if (k === "uiPhoto" && v) v = "(image data, " + Math.round(v.length / 1024) + " KB)";
              o[k] = v === undefined ? null : v;
            });
            return o;
          });
          box.innerHTML = '<pre class="adm-code">' + esc(JSON.stringify(clean, null, 2)) + "</pre>";
        } else {
          box.innerHTML = '<div class="adm-table-wrap"><table class="adm-table"><thead><tr>' +
            cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") +
            "</tr></thead><tbody>" +
            (rows.length ? rows.map(function (r) {
              return "<tr>" + cols.map(function (c) { return '<td class="' + (c === t.key ? "t-strong t-nowrap" : /Address|Design|layout/i.test(c) ? "" : "t-nowrap") + '"' + (/Address/.test(c) ? ' style="min-width:220px"' : "") + ">" + display(r[c], c) + "</td>"; }).join("") + "</tr>";
            }).join("") : '<tr class="adm-empty-row"><td colspan="' + cols.length + '"><i class="fas fa-database"></i>No records yet.' +
              "</td></tr>") +
            "</tbody></table></div>";
        }
        document.getElementById("recHead").textContent = "Records (" + rows.length + ")";
        document.getElementById("recCount").textContent = rows.length + " record" + (rows.length === 1 ? "" : "s") + " in " + t.name;
      }

      /* ---------------------------------------------------- relationships */
      function renderRels() {
        document.getElementById("relList").innerHTML = S.RELATIONSHIPS.filter(function (r) { return swExt.checked || r.note.indexOf("Extension:") !== 0; }).map(function (r) {
          return '<div class="adm-rel"><span class="adm-ent">' + r.from + '</span>' +
            '<span class="adm-rel-mid"><strong>' + esc(r.label) + "</strong>" + esc(r.card) + " &middot; " + esc(r.note) + "</span>" +
            '<span class="adm-ent">' + r.to + "</span></div>";
        }).join("");
      }

      /* ---------------------------------------------------- session & state */
      function renderState() {
        var s = URH.session();
        var p = null;
        try { p = JSON.parse(readStorage("urh_preview_v1") || "null"); } catch (e) { p = null; }
        var admin = URH.currentAdmin();
        document.getElementById("stateJson").textContent = JSON.stringify({
          session: s,
          signedInAs: admin ? admin.adminName + " (" + admin.adminID + ")" : null,
          previewMode: p,
          projectRoot: URH.root,
          floorlyLink: URH.floorlyUrl("index.php").split("?")[0]
        }, null, 2);

        var keys = [];
        try {
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (/^(urh_|floorly:)/.test(k)) keys.push(k);
          }
        } catch (e) { /* storage blocked */ }
        keys.sort();
        var total = 0;
        document.getElementById("storageTable").innerHTML =
          "<tr><th>Browser storage key</th><td>Size</td></tr>" +
          keys.map(function (k) {
            var len = (readStorage(k) || "").length;
            total += len;
            return "<tr><th>" + esc(k) + "</th><td>" + (len / 1024).toFixed(1) + " KB</td></tr>";
          }).join("") +
          "<tr><th>Total</th><td>" + (total / 1024).toFixed(1) + " KB</td></tr>";
      }

      /* ---------------------------------------------------- SQL */
      var swSqlData = document.getElementById("swSqlData");
      var swSqlExt = document.getElementById("swSqlExt");
      function sqlText() { return S.script(db(), { data: swSqlData.checked, extensions: swSqlExt.checked }); }
      function renderSQL() { document.getElementById("sqlOut").textContent = sqlText(); }

      document.getElementById("sqlCopy").addEventListener("click", function () {
        var text = sqlText();
        var done = function () { URHDash.toast("SQL copied to the clipboard."); };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(done, fallback);
        } else { fallback(); }
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) { URHDash.toast("Copy failed. Use Download instead.", "error"); }
          ta.remove();
        }
      });
      document.getElementById("sqlDownload").addEventListener("click", function () {
        download("urhome_urfuture.sql", sqlText(), "application/sql");
      });

      /* ---------------------------------------------------- test controls */
      function fillLoginAs() {
        var all = db();
        var s = URH.session();
        var opt = function (role, id, label) {
          var sel = s && s.role === role && s.id === id;
          return '<option value="' + role + ":" + esc(id) + '"' + (sel ? " selected" : "") + ">" + esc(label) + "</option>";
        };
        document.getElementById("loginAs").innerHTML =
          '<option value="guest:"' + (s ? "" : " selected") + '>Guest (not logged in)</option>' +
          '<optgroup label="Admins">' + all.ADMIN.map(function (a) { return opt("admin", a.adminID, a.adminName + " (" + a.adminID + ")"); }).join("") + "</optgroup>" +
          '<optgroup label="Buyers">' + all.BUYER.map(function (b) { return opt("buyer", b.buyerID, ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() + " (" + b.buyerID + ")"); }).join("") + "</optgroup>" +
          '<optgroup label="Designers (verified)">' + all.DESIGNER.filter(function (d) { return d.designerStatus === "Verified"; }).map(function (d) { return opt("designer", d.designerID, d.designerName + " (" + d.designerID + ")"); }).join("") + "</optgroup>";
      }

      document.getElementById("loginAsBtn").addEventListener("click", function () {
        var v = document.getElementById("loginAs").value.split(":");
        if (v[0] === "guest") {
          try { localStorage.removeItem("urh_session_v1"); localStorage.removeItem("urh_preview_v1"); } catch (e) { /* blocked */ }
          location.href = URH.url("existing-homes.php");
          return;
        }
        URH.login(v[0], v[1]);
        location.href = v[0] === "admin" ? "dev-preview.php" : URH.home(v[0]);
      });

      document.getElementById("addSample").addEventListener("click", function () {
        var all = db();
        var props = all.PROPERTIES.filter(function (p) { return p.propertyStatus === "Available"; });
        if (!all.BUYER.length || !props.length) return URHDash.toast("Need at least one buyer and one available property.", "error");
        var pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };
        var buyer = pick(all.BUYER), prop = pick(props);
        var custom = Math.random() < 0.5;
        var booking = {
          bookingID: URH_DB.nextId("BOOKINGS", "bookingID", "BK"),
          bookingDate: new Date().toISOString().slice(0, 10),
          bookingStatus: "Pending",
          selectedLotSize: pick(prop.propertyLotSizeOption),
          selectedDesign: custom ? "Custom Floorly Plan - Demo layout" : "Standard Layout - Type " + pick(["A", "B", "C"]),
          buyerID: buyer.buyerID,
          propertyID: prop.propertyID,
          uiSource: custom ? "customize" : "existing"
        };
        all.BOOKINGS.push(booking);
        URH_DB.save(all);
        refreshAll();
        URHDash.refreshShell();
        URHDash.toast(booking.bookingID + " added for " + buyer.buyerFName + " at " + prop.propertyName + ".");
      });

      document.getElementById("exportJson").addEventListener("click", function () {
        download("urhome-mock-data-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(db(), null, 2), "application/json");
      });

      var importInput = document.getElementById("importJson");
      importInput.addEventListener("change", function () {
        var file = importInput.files[0];
        importInput.value = "";
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var data = JSON.parse(reader.result);
            var ok = ["ADMIN", "BUYER", "PROPERTIES", "BOOKINGS"].every(function (k) { return Array.isArray(data[k]); });
            if (!ok) throw new Error("missing tables");
            URH_DB.save(data);
            if (!URH.currentAdmin()) {
              URH.login("admin", data.ADMIN[0] ? data.ADMIN[0].adminID : "AD001");
            }
            URHDash.toast("Imported " + file.name + ".");
            setTimeout(function () { location.reload(); }, 600);
          } catch (e) {
            URHDash.toast("That file isn't a UrHome data export.", "error");
          }
        };
        reader.readAsText(file);
      });

      document.getElementById("deleteBuyers").addEventListener("click", function () {
        var all = db();
        if (!all.BUYER.length && !all.BOOKINGS.length && !all.CUSTOMIZATION.length) return URHDash.toast("There are no buyers to delete.");
        URHDash.confirm({
          title: "Delete all " + all.BUYER.length + " buyer" + (all.BUYER.length === 1 ? "" : "s") + "?",
          message: "This removes every buyer account with " + all.BOOKINGS.length + " booking" + (all.BOOKINGS.length === 1 ? "" : "s") + " and " + all.CUSTOMIZATION.length +
            " design request" + (all.CUSTOMIZATION.length === 1 ? "" : "s") + ", their documents and notifications. Units held by confirmed bookings go back on sale. This cannot be undone.",
          confirmText: "Delete buyers"
        }).then(function (yes) {
          if (!yes) return;
          var n = URH_DB.deleteAllBuyers();
          URHDash.toast(n.buyers + " buyer" + (n.buyers === 1 ? "" : "s") + ", " + n.bookings + " booking" + (n.bookings === 1 ? "" : "s") + " and " + n.designs + " design" + (n.designs === 1 ? "" : "s") + " deleted.");
          setTimeout(function () { location.reload(); }, 700);
        });
      });

      document.getElementById("resetData").addEventListener("click", function () {
        URHDash.confirm({
          title: "Reset demo data?",
          message: "Properties, staff accounts and settings go back to the starting data, and all buyers, bookings and designs are removed. Your current session stays signed in.",
          confirmText: "Reset data"
        }).then(function (yes) {
          if (!yes) return;
          URH_DB.reset();
          if (!URH.currentAdmin()) URH.login("admin", "AD001");
          URHDash.toast("Demo data reset.");
          setTimeout(function () { location.reload(); }, 600);
        });
      });

      document.getElementById("clearAll").addEventListener("click", function () {
        URHDash.confirm({
          title: "Clear everything?",
          message: "This resets the sample data and signs everyone out. Saved Floorly projects are kept.",
          confirmText: "Clear all"
        }).then(function (yes) {
          if (!yes) return;
          URH_DB.reset();
          try {
            Object.keys(localStorage).forEach(function (k) {
              if (/^urh_/.test(k) && k !== URH_DB.STORAGE_KEY) localStorage.removeItem(k);
            });
          } catch (e) { /* storage blocked */ }
          location.href = URH.url("login.php");
        });
      });

      /* ---------------------------------------------------- page directory */
      function renderPages() {
        var access = {
          Public: "urh-status--available",
          Buyer: "urh-status--booked",
          Designer: "urh-status--in-review",
          Admin: "urh-status--rejected"
        };
        var pages = [
          ["Home", "index.php", "Public"],
          ["Our Homes (Existing Home flow)", "homes.php", "Public"],
          ["Property detail pages (8)", "anggerik-park.php", "Public"],
          ["About Us", "story.php", "Public"],
          ["Log in", "login.php", "Public"],
          ["Sign up", "signup.php", "Public"],
          ["Buyer Dashboard", "user/dashboard.php", "Buyer"],
          ["My Bookings", "user/my-bookings.php", "Buyer"],
          ["Customization Status", "user/customization-status.php", "Buyer"],
          ["Buyer Profile", "user/profile.php", "Buyer"],
          ["Buyer Settings", "user/settings.php", "Buyer"],
          ["Make a Booking (choice screen)", "make-booking.php", "Public"],
          ["Existing Homes (booking flow)", "existing-homes.php", "Public"],
          ["Property details", "property.php?id=P001", "Public"],
          ["Book Now (login gate + form)", "book.php?id=P001", "Public"],
          ["Floorly landing", "floorly:index.php", "Public"],
          ["Floorly editor", "floorly:editor.php?start=build", "Public"],
          ["Admin Dashboard", "admin/dashboard.php", "Admin"],
          ["Manage Properties", "admin/manage-properties.php", "Admin"],
          ["Manage Bookings & designer assignment", "admin/manage-bookings.php", "Admin"],
          ["Manage Users & designer verification", "admin/manage-users.php", "Admin"],
          ["Admin Profile", "admin/profile.php", "Admin"],
          ["Admin Settings", "admin/settings.php", "Admin"],
          ["View as Buyer / Designer", "admin/preview.php", "Admin"],
          ["Designer Dashboard", "designer/dashboard.php", "Designer"],
          ["Assigned Requests", "designer/assigned-requests.php", "Designer"],
          ["Designer Profile", "designer/profile.php", "Designer"],
          ["Designer Settings", "designer/settings.php", "Designer"],
          ["Schema & Data Preview", "admin/dev-preview.php", "Admin"]
        ];
        document.getElementById("pagesBody").innerHTML = pages.map(function (p) {
          var isFloorly = p[1].indexOf("floorly:") === 0;
          var href = isFloorly ? URH.floorlyUrl(p[1].slice(8)) : URH.url(p[1]);
          var file = isFloorly ? "floorly/" + p[1].slice(8).split("?")[0] : p[1];
          return "<tr><td><strong>" + esc(p[0]) + '</strong><br><span class="t-id">' + esc(file) + "</span></td>" +
            '<td><span class="urh-status ' + access[p[2]] + '">' + p[2] + "</span></td>" +
            '<td class="t-right"><a class="adm-icon-btn" href="' + esc(href) + '" target="_blank" rel="noopener" title="Open in a new tab" aria-label="Open ' + esc(p[0]) + '"><i class="fas fa-arrow-up-right-from-square"></i></a></td></tr>';
        }).join("");
      }

      /* ---------------------------------------------------- wiring */
      function refreshAll() {
        renderEntity();
        renderRels();
        renderState();
        renderSQL();
        fillLoginAs();
      }

      document.getElementById("entTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-entity]");
        if (!t) return;
        state.entity = t.getAttribute("data-entity");
        renderEntity();
      });
      document.getElementById("viewTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-view]");
        if (!t) return;
        state.view = t.getAttribute("data-view");
        document.querySelectorAll("#viewTabs .adm-tab").forEach(function (b) { b.classList.toggle("is-active", b === t); });
        renderEntity();
      });
      swExt.addEventListener("change", function () {
        if (swExt.checked) state.entity = "CUSTOMIZATION";
        renderEntity();
        renderRels();
      });
      swUi.addEventListener("change", renderEntity);
      swSqlData.addEventListener("change", renderSQL);
      swSqlExt.addEventListener("change", renderSQL);
      document.getElementById("stateRefresh").addEventListener("click", function () {
        renderState();
        URHDash.toast("Session and storage refreshed.");
      });

      refreshAll();
      renderPages();
    });
  </script>
</body>
</html>
