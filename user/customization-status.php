<?php
require_once __DIR__ . '/../includes/session.php';
urh_require(['buyer'], '../');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <?php urh_session_script(); ?>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Customization Status | My Account | URHOME URFUTURE</title>
  <meta name="description" content="Follow your Floorly home designs: designer feedback, cost estimate and revisions.">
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
<body class="adm-page" data-role="buyer" data-urh-require="buyer" data-dash-page="customization" data-dash-title="Customization Status">
  <div class="adm-layout">
    <aside class="adm-sidebar" id="admSidebar" aria-label="Account navigation"></aside>

    <div class="adm-main">
      <header class="adm-topbar" id="admTopbar"></header>

      <main class="adm-content">
        <div style="margin-bottom:20px;display:flex;gap:12px;flex-wrap:wrap;align-items:center">
          <div class="adm-tabs" role="tablist" aria-label="Filter by status" id="statusTabs"></div>
          <a class="urh-btn urh-btn--sm" style="margin-left:auto" href="../floorly/index.php?from=urhome" data-urh-link="floorly" data-urh-page="index.php"><i class="fas fa-pen-ruler"></i> New design in Floorly</a>
        </div>

        <!-- Submitted designs -->
        <section class="adm-panel" aria-labelledby="listHead" style="margin-bottom:24px">
          <div class="adm-panel-head">
            <div><h2 id="listHead">Submitted Designs</h2><p>Plans you sent from Floorly. Choose one to see feedback.</p></div>
          </div>
          <div class="dash-designs" id="designList"></div>
        </section>

        <!-- Selected design -->
        <div class="adm-grid-2" id="detail" hidden>
          <div class="adm-stack">
            <section class="adm-panel" aria-labelledby="cHead">
              <div class="adm-panel-head">
                <div><h2 id="cHead">Design</h2><p id="cSub"></p></div>
                <span id="cStatus"></span>
              </div>
              <div id="cPlan"></div>
              <div class="adm-detail" id="cInfo" style="margin-top:20px"></div>
            </section>

            <section class="adm-panel" aria-labelledby="rHead">
              <div class="adm-panel-head">
                <div><h2 id="rHead">Revision History</h2><p>Every version you have sent.</p></div>
              </div>
              <ul class="dash-revisions" id="cRevisions"></ul>
            </section>
          </div>

          <div class="adm-stack">
            <!-- Upload a revision (only when Revision Needed) -->
            <section class="adm-panel" aria-labelledby="upHead" id="revisionPanel" hidden>
              <div class="adm-panel-head">
                <div><h2 id="upHead">Submit a Revision</h2><p>Your designer asked for changes. Upload the updated plan.</p></div>
              </div>
              <form id="revisionForm" novalidate>
                <div class="adm-field">
                  <span class="adm-label">Updated plan file <span class="req">*</span></span>
                  <label class="adm-drop" id="revDrop" for="revFile">
                    <i class="fas fa-cloud-arrow-up"></i>
                    <strong>Upload your revised plan</strong>
                    <small>Click or drag a file here. PNG, JPG, PDF or a Floorly .json export, up to 5 MB.</small>
                  </label>
                  <input type="file" id="revFile" accept="image/png,image/jpeg,image/webp,application/pdf,application/json,.json" hidden>
                  <div class="dash-drop-preview" id="revPreview" hidden></div>
                </div>
                <div class="adm-field" style="margin-top:16px">
                  <label for="revNote">What did you change? <span class="req">*</span></label>
                  <textarea class="adm-textarea" id="revNote" rows="3" placeholder="e.g. Kept a 1.2 m wall section between the kitchen and dining area."></textarea>
                </div>
                <div class="adm-form-actions">
                  <button type="submit" class="urh-btn urh-btn--sm"><i class="fas fa-paper-plane"></i> Submit revision</button>
                </div>
              </form>
            </section>


            <!-- Payment plan for an approved banglo design -->
            <section class="adm-panel" aria-labelledby="payHead" id="payment" hidden>
              <div class="adm-panel-head">
                <div><h2 id="payHead">Payment Plan</h2><p>How your banglo is paid for, stage by stage. A guide only: no payment is taken here.</p></div>
              </div>
              <div id="payBody"></div>
            </section>

            <section class="adm-panel" aria-labelledby="fHead">
              <div class="adm-panel-head">
                <div><h2 id="fHead">Designer Feedback</h2><p id="fSub">Messages between you and your designer.</p></div>
              </div>
              <div class="dash-thread" id="cThread"></div>
              <form id="replyForm" novalidate style="margin-top:18px">
                <div class="adm-field">
                  <label for="replyText">Reply to your designer</label>
                  <textarea class="adm-textarea" id="replyText" rows="2" placeholder="Ask a question or add a note"></textarea>
                </div>
                <div class="adm-form-actions">
                  <button type="submit" class="urh-btn urh-btn--ghost urh-btn--sm"><i class="fas fa-reply"></i> Send reply</button>
                </div>
              </form>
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
      var buyer = URH.currentBuyer();
      if (!buyer) return;
      var esc = URH.escape;
      var params = new URLSearchParams(location.search);

      var FILTERS = [
        ["all", "All"],
        ["review", "In Review"],
        ["Revision Needed", "Revision Needed"],
        ["Approved", "Approved"]
      ];
      var REVIEW = ["Pending Assignment", "Assigned", "In Review"];
      var filter = params.get("filter") === "Approved" ? "Approved" : (params.get("filter") === "revision" ? "Revision Needed" : "all");
      var selected = params.get("id") || "";
      var pendingFile = null;

      function list() { return URH_DB.customizationsForBuyer(buyer.buyerID); }
      function inFilter(c, f) {
        if (f === "all") return true;
        if (f === "review") return REVIEW.indexOf(c.status) !== -1;
        return c.status === f;
      }
      function today() { return new Date().toISOString().slice(0, 10); }
      function latestImage(c) {
        var r = (c.revisions || []).slice().reverse().find(function (x) { return x.image; });
        return r ? r.image : c.planImage;
      }

      /* ---------------------------------------------------------------- tabs + cards */
      function draw() {
        var all = list();
        if (!all.some(function (c) { return c.customizationID === selected; })) {
          var first = all.filter(function (c) { return inFilter(c, filter); })[0] || all[0];
          selected = first ? first.customizationID : "";
        }
        document.getElementById("statusTabs").innerHTML = FILTERS.map(function (t) {
          var n = all.filter(function (c) { return inFilter(c, t[0]); }).length;
          var on = t[0] === filter;
          return '<button type="button" role="tab" class="adm-tab' + (on ? " is-active" : "") + '" aria-selected="' + on + '" data-f="' + t[0] + '">' + t[1] + " <b>" + n + "</b></button>";
        }).join("");

        var rows = all.filter(function (c) { return inFilter(c, filter); });
        var box = document.getElementById("designList");
        if (!all.length) {
          box.innerHTML = '<div class="dash-empty" style="grid-column:1/-1"><i class="fas fa-pen-ruler"></i><h3>No designs yet</h3>' +
            "<p>Design your own layout in Floorly and send it to our designers for review.</p>" +
            '<a class="urh-btn" href="' + esc(URH.floorlyUrl("index.php")) + '"><i class="fas fa-pen-ruler"></i> Open Floorly</a></div>';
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
                '<span style="font-size:0.8rem;color:var(--urh-muted)">' + esc(URH_DB.designPlace(c)) + " &middot; sent " + esc(URH.formatDate(c.submittedDate)) + "</span>" +
                '<span class="dash-design-foot"><strong>' + (c.costEstimate ? esc(URH.formatRM(c.costEstimate)) : "Estimate pending") + "</strong>" +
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
      document.getElementById("designList").addEventListener("click", function (e) {
        var t = e.target.closest(".dash-design");
        if (!t) return;
        selected = t.getAttribute("data-id");
        history.replaceState(null, "", "?id=" + encodeURIComponent(selected));
        clearFile();
        draw();
        document.getElementById("detail").scrollIntoView({ behavior: "smooth", block: "start" });
      });

      /* ---------------------------------------------------------------- detail */
      function drawDetail() {
        var c = URH_DB.getCustomization(selected);
        var detail = document.getElementById("detail");
        detail.hidden = !c || c.buyerID !== buyer.buyerID;
        if (detail.hidden) return;
        var d = c.designerID ? URH_DB.getDesigner(c.designerID) : null;

        document.getElementById("cHead").textContent = c.designName;
        document.getElementById("cSub").textContent = URH_DB.designPlace(c) + " · " + c.customizationID;
        document.getElementById("cStatus").innerHTML = '<span class="' + URH.statusClass(c.status) + '">' + esc(c.status) + "</span>";
        document.getElementById("cPlan").innerHTML = URHDash.designGallery(c);

        document.getElementById("cInfo").innerHTML =
          "<h4>Review</h4>" +
          "<div><small>Designer</small><span>" + esc(d ? d.designerName : "Waiting for the admin team to assign a designer") + "</span></div>" +
          "<div><small>Specialty</small><span>" + esc(d ? (d.designerSpecialty || []).join(", ") : "-") + "</span></div>" +
          "<div><small>Cost estimate</small><span>" + (c.costEstimate ? esc(URH.formatRM(c.costEstimate)) : "Not set yet") + "</span></div>" +
          "<div><small>Submitted</small><span>" + esc(URH.formatDate(c.submittedDate)) + "</span></div>" +
          "<div><small>Type</small><span>Own design (Floorly)</span></div>" +
          "<div><small>Versions</small><span>" + (c.revisions || []).length + "</span></div>" +
          (URHDash.designFacts(c) ? "<h4>House, land &amp; timeline</h4>" + URHDash.designFacts(c) : "<h4>Timeline</h4>" + URHDash.timelineRows(c)) +
          "<h4>Your notes</h4>" +
          '<div style="grid-column:1/-1"><span style="font-weight:500;line-height:1.6">' + esc(c.buyerNotes || "No notes added.") + "</span></div>";

        var pay = document.getElementById("payment");
        pay.hidden = c.status !== "Approved" || !Number(c.estimated_cost_min);
        if (!pay.hidden) { var pb = document.getElementById("payBody"); pb.innerHTML = URHDash.paymentPlanHtml(c, "design"); URHDash.bindPaymentPlan(pb); }


        document.getElementById("cRevisions").innerHTML = (c.revisions || []).slice().reverse().map(function (r) {
          return '<li><span class="dash-rev-no">v' + r.version + "</span><div>" +
            "<strong>" + esc(r.note || "Plan update") + "</strong>" +
            "<small>" + esc(URH.formatDate(r.date)) + "</small>" +
            (r.fileName ? '<span class="dash-file"><i class="far fa-file"></i>' + esc(r.fileName) + "</span>" : "") +
          "</div></li>";
        }).join("") || '<li><div><small>No versions yet.</small></div></li>';

        var thread = (c.feedback || []).map(function (f) {
          if (f.author === "system") {
            return '<div class="dash-msg dash-msg--system">' + esc(f.text) + " &middot; " + esc(URH.formatDate(f.date)) + "</div>";
          }
          var mine = f.author === "buyer";
          return '<div class="dash-msg' + (mine ? " dash-msg--me" : "") + '"><header><i class="fas ' + (mine ? "fa-user" : "fa-pen-ruler") + '"></i>' +
            esc(mine ? "You" : (d ? d.designerName : "Designer")) + " &middot; " + esc(URH.formatDate(f.date)) + "</header>" + esc(f.text) + "</div>";
        }).join("");
        document.getElementById("cThread").innerHTML = thread || '<div class="dash-empty"><i class="far fa-comments"></i><p>No feedback yet. Your designer will write here once they review your plan.</p></div>';
        document.getElementById("fSub").textContent = d ? "Messages between you and " + d.designerName + "." : "A designer has not been assigned yet.";
        document.getElementById("replyForm").hidden = !d || c.status === "Approved";

        document.getElementById("revisionPanel").hidden = c.status !== "Revision Needed";
      }

      /* ---------------------------------------------------------------- revision upload */
      var drop = document.getElementById("revDrop");
      var fileInput = document.getElementById("revFile");
      var preview = document.getElementById("revPreview");

      function clearFile() {
        pendingFile = null;
        preview.hidden = true;
        preview.innerHTML = "";
      }
      function takeFile(file) {
        if (!file) return;
        var okType = /^image\/(png|jpeg|webp)$/.test(file.type) || file.type === "application/pdf" || /\.json$/i.test(file.name);
        if (!okType) return URHDash.toast("Please choose a PNG, JPG, PDF or .json file.", "error");
        if (file.size > 5 * 1024 * 1024) return URHDash.toast("That file is larger than 5 MB.", "error");
        pendingFile = { name: file.name, size: file.size, image: "" };
        function show(src) {
          preview.innerHTML = (src ? '<img src="' + esc(src) + '" alt="">' : '<span class="dash-row-icon"><i class="far fa-file"></i></span>') +
            "<div><strong>" + esc(file.name) + "</strong><small>" + Math.max(1, Math.round(file.size / 1024)) + " KB</small></div>" +
            '<button type="button" aria-label="Remove file" id="revRemove"><i class="fas fa-xmark"></i></button>';
          preview.hidden = false;
          document.getElementById("revRemove").addEventListener("click", clearFile);
        }
        if (/^image\//.test(file.type)) {
          var reader = new FileReader();
          reader.onload = function () {
            var img = new Image();
            img.onload = function () {
              // Shrink to 900px wide so it fits in browser storage
              var scale = Math.min(1, 900 / img.width);
              var canvas = document.createElement("canvas");
              canvas.width = Math.round(img.width * scale);
              canvas.height = Math.round(img.height * scale);
              var ctx = canvas.getContext("2d");
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              pendingFile.image = canvas.toDataURL("image/jpeg", 0.8);
              show(pendingFile.image);
            };
            img.src = reader.result;
          };
          reader.readAsDataURL(file);
        } else {
          show("");
        }
      }
      fileInput.addEventListener("change", function () { takeFile(fileInput.files[0]); fileInput.value = ""; });
      ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("is-over"); }); });
      ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("is-over"); }); });
      drop.addEventListener("drop", function (e) { takeFile(e.dataTransfer.files[0]); });

      document.getElementById("revisionForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var form = e.target;
        URHDash.clearErrors(form);
        var note = document.getElementById("revNote");
        var ok = true;
        if (!pendingFile) { URHDash.toast("Choose the updated plan file first.", "error"); ok = false; }
        if (!note.value.trim()) ok = URHDash.fieldError(note, "Tell your designer what you changed.");
        if (!ok || URHDash.blockedInPreview()) return;

        var c = URH_DB.getCustomization(selected);
        var version = (c.revisions || []).length + 1;
        var revisions = (c.revisions || []).concat([{ version: version, date: today(), note: note.value.trim(), fileName: pendingFile.name, image: pendingFile.image }]);
        var feedback = (c.feedback || []).concat([{ date: today(), author: "system", text: "You submitted version " + version + ". Status changed to In Review." }]);
        try {
          URH_DB.update("CUSTOMIZATION", "customizationID", selected, { revisions: revisions, feedback: feedback, status: "In Review" });
        } catch (err) {
          return URHDash.toast("The image is too large to save in this demo. Try a smaller file.", "error");
        }
        note.value = "";
        clearFile();
        URHDash.refreshShell();
        URHDash.toast("Revision v" + version + " sent to your designer.");
        draw();
      });

      document.getElementById("replyForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var box = document.getElementById("replyText");
        URHDash.clearErrors(e.target);
        if (!box.value.trim()) return URHDash.fieldError(box, "Write a message first.");
        if (URHDash.blockedInPreview()) return;
        var c = URH_DB.getCustomization(selected);
        URH_DB.update("CUSTOMIZATION", "customizationID", selected, {
          feedback: (c.feedback || []).concat([{ date: today(), author: "buyer", text: box.value.trim() }])
        });
        box.value = "";
        URHDash.toast("Message sent.");
        drawDetail();
      });

      if (URHDash.readOnly()) {
        var note = document.createElement("div");
        note.className = "dash-readonly";
        note.innerHTML = '<i class="fas fa-eye"></i> Admin preview: you can look around, but revisions and replies are not saved.';
        document.querySelector(".adm-content").insertBefore(note, document.querySelector(".adm-content").firstChild);
      }

      draw();
    });
  </script>
</body>
</html>
