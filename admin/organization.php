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
  <title>Organization | Admin | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
  <style>
    /* Organization page (Head Admin): the team behind UrHome UrFuture */
    .org-head { display: flex; justify-content: center; margin: 4px 0 8px; }
    .org-line { width: 2px; height: 26px; background: var(--urh-line); margin: 0 auto; }
    .org-teams { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; align-items: start; }
    .org-team { background: #fff; border: 1px solid var(--urh-line); border-radius: 20px; box-shadow: var(--urh-card-shadow); overflow: hidden; }
    .org-team-head { display: flex; align-items: center; gap: 12px; padding: 16px 18px; background: var(--urh-maroon); color: var(--urh-peach); }
    .org-team-head i { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; background: rgba(255, 244, 231, .14); }
    .org-team-head h3 { margin: 0; font-size: 1.02rem; font-weight: 800; color: #fff; }
    .org-team-head small { display: block; font-size: .78rem; color: rgba(255, 244, 231, .75); }
    .org-team-body { display: grid; gap: 14px; padding: 16px; }
    .org-card { border: 1px solid var(--urh-line); border-radius: 16px; padding: 16px; background: #fff; }
    .org-card--head { width: min(560px, 100%); border-color: var(--urh-maroon); box-shadow: var(--urh-card-shadow); background: linear-gradient(135deg, #fff, rgba(252, 192, 125, .18)); }
    .org-person { display: flex; gap: 14px; align-items: center; }
    .org-person .urh-avatar { width: 72px; height: 72px; font-size: 1.6rem; box-shadow: 0 0 0 3px #fff, 0 0 0 5px var(--urh-peach); }
    .org-card--head .org-person .urh-avatar { width: 92px; height: 92px; font-size: 2rem; }
    .org-person h4 { margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--urh-ink); line-height: 1.25; }
    .org-person .org-role { display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; font-size: .78rem; font-weight: 700; color: var(--urh-maroon); background: rgba(102, 0, 51, .07); padding: 3px 9px; border-radius: 999px; }
    .org-contact { display: grid; gap: 4px; margin-top: 12px; font-size: .86rem; }
    .org-contact a, .org-contact span { color: var(--urh-ink); text-decoration: none; display: flex; gap: 8px; align-items: center; word-break: break-all; }
    .org-contact i { width: 16px; color: var(--urh-muted); }
    .org-contact a:hover { color: var(--urh-maroon); text-decoration: underline; }
    .org-meta { margin-top: 12px; padding-top: 12px; border-top: 1px dashed var(--urh-line); display: grid; gap: 8px; }
    .org-meta h5 { margin: 0; font-size: .74rem; letter-spacing: .06em; text-transform: uppercase; color: var(--urh-muted); font-weight: 800; }
    .org-prop { display: flex; justify-content: space-between; gap: 10px; font-size: .85rem; padding: 8px 10px; border-radius: 10px; background: rgba(252, 192, 125, .14); }
    .org-prop strong { display: block; color: var(--urh-ink); }
    .org-prop small { color: var(--urh-muted); }
    .org-prop b { white-space: nowrap; color: var(--urh-maroon); font-size: .82rem; text-align: right; }
    .org-nums { display: flex; flex-wrap: wrap; gap: 6px; }
    .org-nums span { font-size: .78rem; font-weight: 700; padding: 4px 9px; border-radius: 8px; background: rgba(102, 0, 51, .06); color: var(--urh-cocoa); }
    .org-actions { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
    .org-empty { font-size: .86rem; color: var(--urh-muted); padding: 10px; text-align: center; }
    .org-photo-edit { display: flex; gap: 18px; align-items: center; }
    .org-photo-edit .urh-avatar { width: 110px; height: 110px; font-size: 2.2rem; }
    .org-drop { flex: 1; border: 2px dashed var(--urh-line); border-radius: 14px; padding: 18px; text-align: center; cursor: pointer; color: var(--urh-muted); font-size: .88rem; }
    .org-drop.is-over, .org-drop:hover { border-color: var(--urh-maroon); color: var(--urh-maroon); background: rgba(252, 192, 125, .12); }
    @media (max-width: 1180px) { .org-teams { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 760px) { .org-teams { grid-template-columns: 1fr; } .org-photo-edit { flex-direction: column; } }
  </style>
</head>
<body class="adm-page" data-role="admin" data-urh-require="admin" data-adm-page="organization" data-adm-title="Organization">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Admin navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div class="adm-stack">
          <div class="adm-stats" id="orgStats"></div>

          <section class="adm-panel" aria-labelledby="orgTitle">
            <div class="adm-panel-head">
              <div>
                <h2 id="orgTitle">The UrHome UrFuture team</h2>
                <p>Everyone who runs the site: the admins for the existing properties, the customization admins and the designers. Open a card for full details, or change a photo.</p>
              </div>
            </div>
            <div class="org-head" id="orgHead"></div>
            <div class="org-line" aria-hidden="true"></div>
            <div class="org-teams" id="orgTeams"></div>
          </section>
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
      if (URHDash.blocked) return URHDash.showBlocked();
      var esc = URH.escape;
      var REVIEW = ["Assigned", "In Review", "Revision Needed"];

      function count(list, fn) { return list.filter(fn).length; }
      function fmtDate(d) { try { return d ? new Date(d + "T00:00:00").toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric" }) : "-"; } catch (e) { return d || "-"; } }

      /* What each person looks after */
      function propertyStats(db, p) {
        var units = db.UNIT.filter(function (u) { return u.propertyID === p.propertyID; });
        var bks = db.BOOKINGS.filter(function (b) { return b.propertyID === p.propertyID; });
        return {
          total: units.length,
          sold: count(units, function (u) { return u.unitStatus === "Sold"; }),
          owners: count(units, function (u) { return u.unitStatus === "Sold" && !u.bookingID; }),
          active: count(bks, function (b) { return ["Pending", "Action Required", "Approved"].indexOf(b.bookingStatus) !== -1; }),
          confirmed: count(bks, function (b) { return b.bookingStatus === "Confirmed"; })
        };
      }
      function customStats(db) {
        var c = db.CUSTOMIZATION || [];
        return { total: c.length, toAssign: count(c, function (x) { return x.status === "Pending Assignment"; }),
          review: count(c, function (x) { return REVIEW.indexOf(x.status) !== -1; }), approved: count(c, function (x) { return x.status === "Approved"; }) };
      }
      function designerStats(db, d) {
        var c = (db.CUSTOMIZATION || []).filter(function (x) { return x.designerID === d.designerID; });
        return { total: c.length, review: count(c, function (x) { return REVIEW.indexOf(x.status) !== -1; }), approved: count(c, function (x) { return x.status === "Approved"; }) };
      }

      function contact(email, phone) {
        return '<div class="org-contact">' +
          (email ? '<a href="mailto:' + esc(email) + '"><i class="far fa-envelope"></i>' + esc(email) + "</a>" : "") +
          (phone ? '<a href="tel:' + esc(String(phone).replace(/[^\d+]/g, "")) + '"><i class="fas fa-phone"></i>' + esc(phone) + "</a>" : '<span><i class="fas fa-phone"></i>No phone number</span>') +
        "</div>";
      }
      function actions(kind, id) {
        return '<div class="org-actions">' +
          '<button type="button" class="urh-btn urh-btn--sm" data-org-view="' + kind + ":" + esc(id) + '"><i class="far fa-id-card"></i> Details</button>' +
          '<button type="button" class="urh-btn urh-btn--sm urh-btn--ghost" data-org-photo="' + kind + ":" + esc(id) + '"><i class="fas fa-camera"></i> Photo</button>' +
        "</div>";
      }

      function adminCard(db, a, isHead) {
        var me = URH.session() && URH.session().id === a.adminID;
        var body = "";
        if (a.adminRole === "Property Admin") {
          var props = db.PROPERTIES.filter(function (p) { return p.adminID === a.adminID; });
          body = '<div class="org-meta"><h5>Existing properties (' + props.length + ")</h5>" + (props.length ? props.map(function (p) {
            var s = propertyStats(db, p);
            return '<div class="org-prop"><span><strong>' + esc(p.propertyName) + "</strong><small>" + esc(p.propertyLocation || "") + " &middot; " + esc(p.propertyStage || "") + "</small></span>" +
              "<b>" + s.sold + " / " + s.total + " sold<br><small>" + s.active + " booking" + (s.active === 1 ? "" : "s") + " open</small></b></div>";
          }).join("") : '<div class="org-empty">No property assigned yet.</div>') + "</div>";
        } else if (a.adminRole === "Customization Admin") {
          var cs = customStats(db);
          body = '<div class="org-meta"><h5>Customization requests (shared)</h5><div class="org-nums">' +
            "<span>" + cs.toAssign + " to assign</span><span>" + cs.review + " with designers</span><span>" + cs.approved + " approved</span>" +
            "<span>" + db.DESIGNER.length + " designers</span></div></div>";
        } else if (isHead) {
          var sold = count(db.UNIT, function (u) { return u.unitStatus === "Sold"; });
          body = '<div class="org-meta"><h5>Looks after everything</h5><div class="org-nums">' +
            "<span>" + db.PROPERTIES.length + " properties</span><span>" + sold + " / " + db.UNIT.length + " units sold</span>" +
            "<span>" + db.BUYER.length + " buyers</span><span>" + (db.ADMIN.length - 1) + " admins</span><span>" + db.DESIGNER.length + " designers</span></div></div>";
        }
        return '<article class="org-card' + (isHead ? " org-card--head" : "") + '">' +
          '<div class="org-person">' + URHDash.avatar(a.adminName, a.uiPhoto) +
            "<div><h4>" + esc(a.adminName) + (me ? ' <small class="t-muted">(you)</small>' : "") + "</h4>" +
            '<span class="org-role"><i class="fas fa-user-shield"></i> ' + esc(a.adminRole || "Admin") + " &middot; " + esc(a.adminID) + "</span></div></div>" +
          contact(a.adminEmail, a.adminPhone) + body + actions("admin", a.adminID) + "</article>";
      }

      function designerCard(db, d) {
        var s = designerStats(db, d);
        return '<article class="org-card">' +
          '<div class="org-person">' + URHDash.avatar(d.designerName, d.uiPhoto) +
            "<div><h4>" + esc(d.designerName) + "</h4>" +
            '<span class="org-role"><i class="fas fa-pen-ruler"></i> Designer &middot; ' + esc(d.designerID) + "</span></div></div>" +
          contact(d.designerEmail, d.designerPhone) +
          '<div class="org-meta"><h5>Specialty</h5><div class="org-nums">' + ((d.designerSpecialty || []).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") || "<span>-</span>") + "</div>" +
          "<h5>Work</h5><div class=\"org-nums\"><span>" + esc(d.designerStatus || "Pending") + "</span><span>" + s.review + " to review</span><span>" + s.approved + " approved</span><span>Joined " + esc(fmtDate(d.uiJoined)) + "</span></div></div>" +
          actions("designer", d.designerID) + "</article>";
      }

      function team(icon, title, sub, cards) {
        return '<section class="org-team"><div class="org-team-head"><i class="' + icon + '"></i><div><h3>' + title + "</h3><small>" + sub + "</small></div></div>" +
          '<div class="org-team-body">' + (cards || '<div class="org-empty">Nobody here yet.</div>') + "</div></section>";
      }

      function paint() {
        var db = URH_DB.get();
        var role = function (r) { return db.ADMIN.filter(function (a) { return (a.adminRole || "Head Admin") === r; }); };
        var heads = role("Head Admin"), props = role("Property Admin"), custs = role("Customization Admin");
        var verified = count(db.DESIGNER, function (d) { return d.designerStatus === "Verified"; });
        document.getElementById("orgStats").innerHTML = [
          ["fas fa-user-tie", heads.length, "Head Admin", "Whole system"],
          ["fas fa-building", props.length, "Property Admins", db.PROPERTIES.length + " existing properties"],
          ["fas fa-vector-square", custs.length, "Customization Admins", customStats(db).total + " design requests"],
          ["fas fa-pen-ruler", db.DESIGNER.length, "Designers", verified + " verified"]
        ].map(function (s) {
          return '<div class="adm-stat"><div class="adm-stat-icon"><i class="' + s[0] + '"></i></div><strong>' + s[1] + "</strong><span>" + s[2] + "</span><small>" + esc(s[3]) + "</small></div>";
        }).join("");
        document.getElementById("orgHead").innerHTML = heads.map(function (a) { return adminCard(db, a, true); }).join("");
        document.getElementById("orgTeams").innerHTML =
          team("fas fa-building", "Existing Properties", props.length + " admins &middot; 2 properties each", props.map(function (a) { return adminCard(db, a); }).join("")) +
          team("fas fa-vector-square", "Customization", custs.length + " admins &middot; banglo designs", custs.map(function (a) { return adminCard(db, a); }).join("")) +
          team("fas fa-pen-ruler", "Designers", db.DESIGNER.length + " designers &middot; managed by Customization", db.DESIGNER.map(function (d) { return designerCard(db, d); }).join(""));
      }

      function find(key) {
        var k = key.split(":"), db = URH_DB.get();
        return k[0] === "admin" ? { kind: "admin", rec: db.ADMIN.find(function (a) { return a.adminID === k[1]; }) }
          : { kind: "designer", rec: db.DESIGNER.find(function (d) { return d.designerID === k[1]; }) };
      }

      /* Full details */
      function openDetails(key) {
        var f = find(key), r = f.rec, db = URH_DB.get();
        if (!r) return;
        var isA = f.kind === "admin", name = isA ? r.adminName : r.designerName;
        var rows = isA ? [["ID", r.adminID], ["Role", r.adminRole], ["Email", r.adminEmail], ["Phone", r.adminPhone || "-"]]
          : [["ID", r.designerID], ["Role", "Designer"], ["Email", r.designerEmail], ["Phone", r.designerPhone || "-"], ["Specialty", (r.designerSpecialty || []).join(", ") || "-"], ["Status", r.designerStatus || "-"], ["Joined", fmtDate(r.uiJoined)]];
        var extra = "";
        if (isA && r.adminRole === "Property Admin") {
          extra = '<h4 style="margin:18px 0 8px">Properties</h4>' + db.PROPERTIES.filter(function (p) { return p.adminID === r.adminID; }).map(function (p) {
            var s = propertyStats(db, p);
            return '<div class="org-prop" style="margin-bottom:8px"><span><strong>' + esc(p.propertyName) + "</strong><small>" + esc(p.propertyLocation || "") + "</small></span>" +
              "<b>" + s.sold + " / " + s.total + " sold &middot; " + s.owners + " owners<br><small>" + s.active + " open &middot; " + s.confirmed + " confirmed bookings</small></b></div>";
          }).join("");
        } else if (!isA) {
          var mine = (db.CUSTOMIZATION || []).filter(function (c) { return c.designerID === r.designerID; });
          extra = '<h4 style="margin:18px 0 8px">Design requests (' + mine.length + ")</h4>" + (mine.length ? mine.map(function (c) {
            return '<div class="org-prop" style="margin-bottom:8px"><span><strong>' + esc(c.designName || c.customizationID) + "</strong><small>" + esc(c.customizationID) + "</small></span><b>" + esc(c.status) + "</b></div>";
          }).join("") : '<div class="org-empty">No requests assigned yet.</div>');
        }
        URHDash.openModal({
          title: name, subtitle: isA ? r.adminRole : "Designer",
          icon: '<div style="display:flex;justify-content:center;margin-bottom:10px">' + URHDash.avatar(name, r.uiPhoto, "") .replace('class="urh-avatar ', 'style="width:110px;height:110px;font-size:2.2rem" class="urh-avatar ') + "</div>",
          body: '<div class="adm-detail" style="margin:0">' + rows.map(function (x) { return "<div><small>" + esc(x[0]) + "</small><span>" + esc(x[1]) + "</span></div>"; }).join("") + "</div>" + extra,
          foot: '<button type="button" class="urh-btn urh-btn--ghost" data-adm-close>Close</button><button type="button" class="urh-btn" data-org-photo="' + esc(key) + '"><i class="fas fa-camera"></i> Change photo</button>'
        });
      }

      /* Change or remove a photo (same 256 px square crop as the profile pages) */
      function openPhoto(key) {
        var f = find(key), r = f.rec;
        if (!r) return;
        var isA = f.kind === "admin", name = isA ? r.adminName : r.designerName, pending = null;
        var m = URHDash.openModal({
          title: "Photo of " + name, subtitle: "Shown on their profile, in the sidebar and across the admin pages.",
          body: '<div class="org-photo-edit"><span id="orgPhotoPrev"></span>' +
            '<label class="org-drop" id="orgDrop"><input type="file" id="orgFile" accept=".jpg,.jpeg,.jfif,.png,.webp,image/jpeg,image/png,image/webp" hidden>' +
            '<i class="fas fa-cloud-arrow-up" style="font-size:1.6rem;display:block;margin-bottom:6px"></i>Click or drag a photo here<br><small>JPG/JPEG, PNG or WEBP, up to 10 MB</small></label></div>',
          foot: '<button type="button" class="urh-btn urh-btn--ghost" id="orgRemove"' + (r.uiPhoto ? "" : " hidden") + '><i class="far fa-trash-can"></i> Remove photo</button>' +
            '<button type="button" class="urh-btn urh-btn--ghost" data-adm-close>Cancel</button><button type="button" class="urh-btn" id="orgSave" disabled><i class="fas fa-check"></i> Save photo</button>'
        });
        var prev = m.el.querySelector("#orgPhotoPrev");
        var show = function (src) { prev.innerHTML = URHDash.avatar(name, src); };
        show(r.uiPhoto);
        URHDash.bindPhotoDrop(m.el.querySelector("#orgDrop"), m.el.querySelector("#orgFile"), function (dataUrl) {
          pending = dataUrl; show(dataUrl); m.el.querySelector("#orgSave").disabled = false;
        });
        var save = function (photo, msg) {
          if (isA) URH_DB.update("ADMIN", "adminID", r.adminID, { uiPhoto: photo });
          else URH_DB.update("DESIGNER", "designerID", r.designerID, { uiPhoto: photo });
          m.close();
          document.querySelectorAll(".adm-modal-backdrop").forEach(function (b) { b.remove(); });
          document.body.style.overflow = "";
          paint();
          if (URHDash.refreshShell) URHDash.refreshShell();
          URHDash.toast(msg);
        };
        m.el.querySelector("#orgSave").addEventListener("click", function () { if (pending) save(pending, "Photo of " + name + " saved."); });
        m.el.querySelector("#orgRemove").addEventListener("click", function () { save("", "Photo of " + name + " removed."); });
      }

      document.addEventListener("click", function (e) {
        var v = e.target.closest("[data-org-view]");
        if (v) return openDetails(v.getAttribute("data-org-view"));
        var p = e.target.closest("[data-org-photo]");
        if (p) return openPhoto(p.getAttribute("data-org-photo"));
      });
      window.addEventListener("storage", paint);   // another admin changed something
      paint();
    });
  </script>
</body>
</html>
