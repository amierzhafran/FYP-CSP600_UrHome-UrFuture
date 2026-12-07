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
  <title>Assigned Requests | Designer Studio | URHOME URFUTURE</title>
  <link rel="icon" type="image/png" href="../assets/logo/LOGO LATEST.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..700;1,400..700&family=Alice&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

  <link rel="stylesheet" href="../<?= urh_v('assets/style.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/urhome-ui.css') ?>">
  <link rel="stylesheet" href="../<?= urh_v('assets/css/dashboard.css') ?>">
</head>
<body class="adm-page" data-role="designer" data-urh-require="designer" data-dash-page="requests" data-dash-title="Assigned Requests">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Designer navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div style="margin-bottom:20px">
          <div class="adm-tabs" role="tablist" aria-label="Filter by status" id="statusTabs"></div>
        </div>

        <!-- Request cards -->
        <section class="adm-panel" aria-labelledby="listHead" style="margin-bottom:24px">
          <div class="adm-panel-head">
            <div><h2 id="listHead">Your Requests</h2><p>Finished designs from buyers who chose Customize Home. Choose one to review.</p></div>
          </div>
          <div class="dash-designs" id="reqList"></div>
        </section>

        <!-- Selected request -->
        <div class="adm-grid-2" id="detail" hidden>
          <div class="adm-stack">
            <section class="adm-panel" aria-labelledby="dHead">
              <div class="adm-panel-head">
                <div><h2 id="dHead">Design</h2><p id="dSub"></p></div>
                <span id="dStatus"></span>
              </div>
              <div id="dPlan"></div>
              <p class="adm-hint" style="margin-top:10px"><i class="fas fa-lock"></i> View only. This is the buyer's finished design from Floorly; you can't change it.</p>
              <div class="adm-detail" id="dInfo" style="margin-top:16px"></div>
            </section>

            <section class="adm-panel" aria-labelledby="rHead">
              <div class="adm-panel-head">
                <div><h2 id="rHead">Versions</h2><p>Every version the buyer has sent.</p></div>
              </div>
              <ul class="dash-revisions" id="dRevisions"></ul>
            </section>
          </div>

          <div class="adm-stack">
            <!-- Review decision -->
            <section class="adm-panel" aria-labelledby="revHead">
              <div class="adm-panel-head">
                <div><h2 id="revHead">Your Review</h2><p id="revSub">Set a cost estimate, then approve the design or ask for a revision.</p></div>
              </div>
              <form id="reviewForm" novalidate>
                <div class="adm-form-grid">
                  <div class="adm-field is-full">
                    <label for="rCost">Cost estimate (RM) <span class="req">*</span></label>
                    <input class="adm-input" id="rCost" type="number" min="0" step="100" inputmode="numeric" placeholder="e.g. 18500">
                    <span class="adm-hint">Extra cost of the buyer's changes. It appears in their price breakdown.</span>
                    <span class="adm-hint" id="autoCost" hidden></span>
                  </div>
                  <div class="adm-field is-full">
                    <span class="adm-label" id="decLabel">Decision <span class="req">*</span></span>
                    <div class="adm-pick-list" role="radiogroup" aria-labelledby="decLabel" style="grid-template-columns:1fr 1fr">
                      <label class="adm-pick"><input type="radio" name="decision" value="Approved">
                        <span class="adm-pick-icon"><i class="fas fa-circle-check"></i></span>
                        <span><strong>Approve design</strong><small>The admin can confirm the booking</small></span></label>
                      <label class="adm-pick"><input type="radio" name="decision" value="Revision Needed">
                        <span class="adm-pick-icon"><i class="fas fa-rotate"></i></span>
                        <span><strong>Request revision</strong><small>The buyer uploads a new version</small></span></label>
                    </div>
                  </div>
                  <div class="adm-field is-full">
                    <label for="rNote">Feasibility feedback <span class="req">*</span></label>
                    <textarea class="adm-textarea" id="rNote" rows="4" placeholder="What works, what can't be built, and what the buyer should change."></textarea>
                  </div>
                </div>
                <div class="adm-form-actions">
                  <button type="button" class="urh-btn urh-btn--ghost urh-btn--sm" id="saveCost"><i class="fas fa-floppy-disk"></i> Save estimate only</button>
                  <button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-paper-plane"></i> Send review</button>
                </div>
              </form>
              <div class="adm-note" id="approvedNote" hidden><i class="fas fa-circle-check"></i><div>You approved this design. The admin team will confirm the buyer's booking.</div></div>
            </section>

            <!-- Thread -->
            <section class="adm-panel" aria-labelledby="tHead">
              <div class="adm-panel-head">
                <div><h2 id="tHead">Messages</h2><p id="tSub">Your feedback and the buyer's replies.</p></div>
              </div>
              <div class="dash-thread" id="dThread"></div>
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
      var me = URH.currentDesigner();
      if (!me) return;
      var esc = URH.escape;
      var params = new URLSearchParams(location.search);
      var FILTERS = [["all", "All"], ["review", "Pending Review"], ["revision", "Revision Requested"], ["approved", "Approved"]];
      var filter = FILTERS.some(function (f) { return f[0] === params.get("filter"); }) ? params.get("filter") : "all";
      var selected = params.get("id") || "";

      function list() { return URH_DB.customizationsForDesigner(me.designerID); }
      function inFilter(c, f) {
        if (f === "all") return true;
        if (f === "review") return c.status === "Assigned" || c.status === "In Review";
        if (f === "revision") return c.status === "Revision Needed";
        return c.status === "Approved";
      }
      function today() { return new Date().toISOString().slice(0, 10); }
      function buyerOf(c) { return URH_DB.getBuyer(c.buyerID) || {}; }
      function buyerName(b) { return ((b.buyerFName || "") + " " + (b.buyerLName || "")).trim() || "Buyer"; }
      function latestImage(c) {
        var r = (c.revisions || []).slice().reverse().find(function (x) { return x.image; });
        return r ? r.image : c.planImage;
      }

      /* ---------------------------------------------------------------- cards */
      function draw() {
        var all = list();
        if (!all.some(function (c) { return c.customizationID === selected; })) {
          var first = all.filter(function (c) { return inFilter(c, filter); })[0];
          selected = first ? first.customizationID : "";
        }
        document.getElementById("statusTabs").innerHTML = FILTERS.map(function (t) {
          var n = all.filter(function (c) { return inFilter(c, t[0]); }).length;
          var on = t[0] === filter;
          return '<button type="button" role="tab" class="adm-tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-f="' + t[0] + '">' + t[1] + " <b>" + n + "</b></button>";
        }).join("");

        var rows = all.filter(function (c) { return inFilter(c, filter); });
        var box = document.getElementById("reqList");
        if (!all.length) {
          box.innerHTML = '<div class="dash-empty" style="grid-column:1/-1"><i class="fas fa-inbox"></i><h3>No requests yet</h3><p>The admin team will assign customized designs to you here.</p></div>';
        } else if (!rows.length) {
          box.innerHTML = '<div class="dash-empty" style="grid-column:1/-1"><i class="fas fa-filter"></i><h3>Nothing here</h3><p>Try another filter.</p></div>';
        } else {
          box.innerHTML = rows.map(function (c) {
            var img = latestImage(c);
            return '<button type="button" class="dash-design' + (c.customizationID === selected ? " is-selected" : "") + '" data-id="' + esc(c.customizationID) + '" aria-pressed="' + (c.customizationID === selected) + '">' +
              '<span class="dash-design-img">' + (img ? '<img src="' + esc(URHDash.asset(img)) + '" alt="" loading="lazy">' : '<i class="fas fa-vector-square"></i>') + "</span>" +
              '<span class="dash-design-body">' +
                '<span class="' + URH.statusClass(c.status) + '" style="align-self:flex-start">' + esc(c.status) + "</span>" +
                '<span style="font-family:var(--font-serif);font-size:1.15rem;color:var(--urh-maroon)">' + esc(c.designName) + "</span>" +
                '<span style="font-size:0.8rem;color:var(--urh-muted)">' + esc(buyerName(buyerOf(c))) + " &middot; " + esc(URH_DB.designPlace(c)) + "</span>" +
                '<span class="dash-design-foot"><strong>' + (c.costEstimate ? esc(URH.formatRM(c.costEstimate)) : "No estimate yet") + "</strong>" +
                  '<small style="color:var(--urh-muted)">v' + (c.revisions || []).length + "</small></span>" +
              "</span></button>";
          }).join("");
        }
        drawDetail();
      }

      document.getElementById("statusTabs").addEventListener("click", function (e) {
        var t = e.target.closest("[data-f]");
        if (!t) return;
        filter = t.getAttribute("data-f");
        var rows = list().filter(function (c) { return inFilter(c, filter); });
        if (rows.length && !rows.some(function (c) { return c.customizationID === selected; })) selected = rows[0].customizationID;
        draw();
      });
      document.getElementById("reqList").addEventListener("click", function (e) {
        var t = e.target.closest(".dash-design");
        if (!t) return;
        selected = t.getAttribute("data-id");
        history.replaceState(null, "", "?id=" + encodeURIComponent(selected));
        openRequest(selected);
        draw();
        document.getElementById("detail").scrollIntoView({ behavior: "smooth", block: "start" });
      });

      /** Opening a newly assigned request starts the review (Assigned -> In Review). */
      function openRequest(id) {
        var c = URH_DB.getCustomization(id);
        if (!c || c.designerID !== me.designerID || c.status !== "Assigned" || URHDash.readOnly()) return;
        URH_DB.update("CUSTOMIZATION", "customizationID", id, {
          status: "In Review",
          feedback: (c.feedback || []).concat([{ date: today(), author: "system", text: me.designerName + " started reviewing this design." }])
        });
        URHDash.refreshShell();
      }

      /* ---------------------------------------------------------------- detail */
      function drawDetail() {
        var c = URH_DB.getCustomization(selected);
        var detail = document.getElementById("detail");
        detail.hidden = !c || c.designerID !== me.designerID;
        if (detail.hidden) return;
        var b = buyerOf(c);

        document.getElementById("dHead").textContent = c.designName;
        document.getElementById("dSub").textContent = buyerName(b) + " · " + URH_DB.designPlace(c) + " · " + c.customizationID;
        document.getElementById("dStatus").innerHTML = '<span class="' + URH.statusClass(c.status) + '">' + esc(c.status) + "</span>";
        document.getElementById("dPlan").innerHTML = URHDash.designGallery(c);

        document.getElementById("dInfo").innerHTML =
          "<h4>Request</h4>" +
          "<div><small>Buyer</small><span>" + esc(buyerName(b)) + "</span></div>" +
          "<div><small>Type</small><span>" + esc(URH_DB.designPlace(c)) + "</span></div>" +
          "<div><small>Submitted</small><span>" + esc(URH.formatDate(c.submittedDate)) + "</span></div>" +
          (URHDash.designFacts(c) ? "<h4>House, land &amp; timeline</h4>" + URHDash.designFacts(c) : "<h4>Timeline</h4>" + URHDash.timelineRows(c)) +
          "<h4>Buyer's notes</h4>" +
          '<div style="grid-column:1/-1"><span style="font-weight:500;line-height:1.6">' + esc(c.buyerNotes || "No notes added.") + "</span></div>";

        document.getElementById("dRevisions").innerHTML = (c.revisions || []).slice().reverse().map(function (r) {
          return '<li><span class="dash-rev-no">v' + r.version + "</span><div>" +
            "<strong>" + esc(r.note || "Plan update") + "</strong>" +
            "<small>" + esc(URH.formatDate(r.date)) + "</small>" +
            (r.fileName ? '<span class="dash-file"><i class="far fa-file"></i>' + esc(r.fileName) + "</span>" : "") +
          "</div></li>";
        }).join("") || '<li><div><small>No versions yet.</small></div></li>';

        document.getElementById("dThread").innerHTML = (c.feedback || []).map(function (f) {
          if (f.author === "system") return '<div class="dash-msg dash-msg--system">' + esc(f.text) + " &middot; " + esc(URH.formatDate(f.date)) + "</div>";
          var mine = f.author === "designer";
          return '<div class="dash-msg' + (mine ? " dash-msg--me" : "") + '"><header><i class="fas ' + (mine ? "fa-pen-ruler" : "fa-user") + '"></i>' +
            esc(mine ? "You" : buyerName(b)) + " &middot; " + esc(URH.formatDate(f.date)) + "</header>" + esc(f.text) + "</div>";
        }).join("") || '<div class="dash-empty"><i class="far fa-comments"></i><p>No messages yet. Your review will appear here.</p></div>';

        var form = document.getElementById("reviewForm");
        var done = c.status === "Approved";
        var waiting = c.status === "Revision Needed";
        form.hidden = done;
        document.getElementById("approvedNote").hidden = !done;
        document.getElementById("revSub").textContent = waiting
          ? "You asked for a revision. You can still update your review while the buyer works on it."
          : "Set a cost estimate, then approve the design or ask for a revision.";
        URHDash.clearErrors(form);
        form.querySelector("#rCost").value = c.costEstimate || "";
        var ac = document.getElementById("autoCost");
        ac.hidden = !c.estimated_cost_min;
        if (c.estimated_cost_min) ac.innerHTML = '<i class="fas fa-calculator"></i> Automatic building estimate: <strong>' + esc(URH.formatRM(c.estimated_cost_min)) +
          (c.estimated_cost_max > c.estimated_cost_min ? " – " + esc(URH.formatRM(c.estimated_cost_max)) : "") + "</strong> (" + esc(Number(c.calculated_builtup_sqft || 0).toLocaleString("en-MY")) + " sq ft). " +
          '<button type="button" class="urh-link" data-use-auto="' + c.estimated_cost_min + '" style="background:none;border:0;padding:0;cursor:pointer;font:inherit">Use ' + esc(URH.formatRM(c.estimated_cost_min)) + "</button>";
        form.querySelector("#rNote").value = "";
        form.querySelectorAll('input[name="decision"]').forEach(function (r) { r.checked = false; });
      }

      /* ---------------------------------------------------------------- save review */
      var form = document.getElementById("reviewForm");
      document.getElementById("autoCost").addEventListener("click", function (e) {
        var b = e.target.closest("[data-use-auto]");
        if (b) { form.querySelector("#rCost").value = b.getAttribute("data-use-auto"); form.querySelector("#rCost").focus(); }
      });
      function costOk() {
        var cost = form.querySelector("#rCost");
        if (cost.value === "" || Number(cost.value) < 0) return URHDash.fieldError(cost, "Enter the cost estimate in RM (0 if there is no extra cost).");
        return true;
      }
      document.getElementById("saveCost").addEventListener("click", function () {
        URHDash.clearErrors(form);
        if (!costOk() || URHDash.blockedInPreview()) return;
        URH_DB.update("CUSTOMIZATION", "customizationID", selected, { costEstimate: Number(form.querySelector("#rCost").value) });
        URHDash.toast("Cost estimate saved.");
        draw();
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        URHDash.clearErrors(form);
        var note = form.querySelector("#rNote");
        var decision = form.querySelector('input[name="decision"]:checked');
        var ok = costOk();
        if (!decision) { URHDash.fieldError(form.querySelector('input[name="decision"]'), "Choose Approve or Request revision."); ok = false; }
        if (!note.value.trim()) ok = URHDash.fieldError(note, decision && decision.value === "Approved" ? "Add a short note for the buyer." : "Tell the buyer what to change.");
        if (!ok || URHDash.blockedInPreview()) return;
        var c = URH_DB.getCustomization(selected);
        URH_DB.update("CUSTOMIZATION", "customizationID", selected, {
          costEstimate: Number(form.querySelector("#rCost").value),
          status: decision.value,
          feedback: (c.feedback || []).concat([
            { date: today(), author: "designer", text: note.value.trim() },
            { date: today(), author: "system", text: decision.value === "Approved" ? "Design approved. The buyer has been notified with the estimated completion date." : "Revision requested. Waiting for the buyer to upload a new version." }
          ])
        });
        if (decision.value === "Approved") {
          // Approval date starts the build timeline; the buyer gets a "Congrats" alert
          var all = URH_DB.get();
          var row = all.CUSTOMIZATION.find(function (x) { return x.customizationID === selected; });
          URH_DB.approveIn(all, row, "customization");
          URH_DB.save(all);
        }
        URHDash.refreshShell();
        URHDash.toast(decision.value === "Approved" ? "“" + c.designName + "” approved." : "Revision requested from the buyer.");
        draw();
      });

      if (URHDash.readOnly()) {
        var n = document.createElement("div");
        n.className = "dash-readonly";
        n.innerHTML = '<i class="fas fa-eye"></i> Admin preview: you can look around, but reviews are not saved.';
        document.querySelector(".adm-content").insertBefore(n, document.querySelector(".adm-content").firstChild);
      }

      if (selected) openRequest(selected);
      draw();
    });
  </script>
</body>
</html>
