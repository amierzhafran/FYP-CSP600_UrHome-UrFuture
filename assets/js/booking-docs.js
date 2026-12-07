/**
 * URHOME URFUTURE — booking document uploads (shared)
 * --------------------------------------------------------------------------
 * Used by book.php (first upload), user/my-bookings.php (re-upload) and
 * admin/manage-bookings.php (preview). Needs mock-data.js (URH_DB, URH_FILES).
 *
 * Mock phase: the file itself is kept in the browser (IndexedDB) under
 * "<bookingID>:<doc_type>:v<version>"; the booking stores the details
 * (name, type, size, planned server path, status).
 * PHP phase: upload with FormData to e.g. api/upload-document.php, save to
 * uploads/bookings/<bookingID>/ and insert a BOOKING_DOCUMENT row.
 */
(function (window) {
  "use strict";

  var D = window.URH_DB;
  var OPT = D.BOOKING_OPTIONS;

  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function fmtSize(bytes) {
    bytes = Number(bytes || 0);
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
  }

  function ext(name) {
    var m = String(name || "").toLowerCase().match(/\.([a-z0-9]+)$/);
    return m ? m[1] : "";
  }

  /** "" when the file is fine, otherwise a plain message. */
  function check(file) {
    if (!file) return "Please choose a file.";
    if (OPT.fileExts.indexOf(ext(file.name)) === -1) return "Please upload a PDF, JPG or PNG file.";
    if (file.size > OPT.maxFileBytes) return "This file is " + fmtSize(file.size) + ". The limit is 5 MB.";
    if (!file.size) return "This file is empty. Please choose another one.";
    return "";
  }

  function iconFor(typeOrName) {
    return /pdf/i.test(typeOrName || "") ? "fa-file-pdf" : "fa-file-image";
  }

  /** One upload slot. opts: { required, remark, buttonText, idPrefix } */
  function slotHtml(key, opts) {
    opts = opts || {};
    var t = D.docType(key);
    var id = (opts.idPrefix || "doc") + "-" + key;
    return '<div class="urh-doc" data-doc="' + key + '">' +
      '<span class="urh-doc-icon"><i class="fas fa-file-arrow-up" aria-hidden="true"></i></span>' +
      "<div>" +
        '<span class="urh-doc-title" id="' + id + '-label">' + esc(t.label) + (opts.required === false ? "" : ' <span class="req">*</span>') + "</span>" +
        '<span class="urh-doc-hint">' + esc(t.hint) + "</span>" +
        (opts.remark ? '<div class="urh-doc-remark"><i class="fas fa-circle-exclamation" aria-hidden="true"></i> <strong>Admin note:</strong> ' + esc(opts.remark) + "</div>" : "") +
        '<div class="urh-doc-file" hidden><i class="fas fa-file" aria-hidden="true"></i><span></span><small></small></div>' +
      "</div>" +
      '<div class="urh-doc-actions">' +
        '<label class="urh-doc-btn"><i class="fas fa-upload" aria-hidden="true"></i> <b>' + esc(opts.buttonText || "Choose file") + "</b>" +
          '<input type="file" id="' + id + '" accept="' + OPT.fileAccept + '" aria-labelledby="' + id + '-label"></label>' +
        '<button type="button" class="urh-doc-remove" hidden aria-label="Remove file"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
      "</div>" +
    "</div>";
  }

  /** Wire every .urh-doc inside root. files = { key: File }. onChange() runs after a change. */
  function bind(root, files, onChange) {
    root.querySelectorAll(".urh-doc").forEach(function (slot) {
      var key = slot.getAttribute("data-doc");
      var input = slot.querySelector('input[type="file"]');
      var info = slot.querySelector(".urh-doc-file");
      var remove = slot.querySelector(".urh-doc-remove");
      var btnText = slot.querySelector(".urh-doc-btn b");
      var firstText = btnText.textContent;

      function setError(msg) {
        var old = slot.querySelector(".urh-ferror");
        if (old) old.remove();
        slot.classList.toggle("is-invalid", !!msg);
        if (msg) {
          var s = document.createElement("span");
          s.className = "urh-ferror";
          s.setAttribute("role", "alert");
          s.textContent = msg;
          info.parentNode.appendChild(s);
        }
      }
      function paint() {
        var f = files[key];
        slot.classList.toggle("has-file", !!f);
        info.hidden = !f;
        remove.hidden = !f;
        btnText.textContent = f ? "Change" : firstText;
        if (f) {
          info.querySelector("i").className = "fas " + iconFor(f.type || f.name);
          info.querySelector("span").textContent = f.name;
          info.querySelector("small").textContent = fmtSize(f.size);
        }
      }
      function take(file) {
        var msg = check(file);
        if (msg) { setError(msg); input.value = ""; return; }
        files[key] = file;
        setError("");
        paint();
        if (onChange) onChange(key);
      }
      input.addEventListener("change", function () { if (input.files && input.files[0]) take(input.files[0]); });
      remove.addEventListener("click", function () {
        delete files[key];
        input.value = "";
        paint();
        if (onChange) onChange(key);
      });
      ["dragenter", "dragover"].forEach(function (ev) {
        slot.addEventListener(ev, function (e) { e.preventDefault(); slot.classList.add("is-dragover"); });
      });
      ["dragleave", "drop"].forEach(function (ev) {
        slot.addEventListener(ev, function (e) { e.preventDefault(); slot.classList.remove("is-dragover"); });
      });
      slot.addEventListener("drop", function (e) {
        var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) take(f);
      });
      slot._setError = setError;
      paint();
    });
  }

  /** Show "please upload" errors on visible slots with no file. Returns true when all are filled. */
  function requireAll(root, files, keys) {
    var ok = true;
    keys.forEach(function (k) {
      var slot = root.querySelector('.urh-doc[data-doc="' + k + '"]');
      if (!files[k]) {
        ok = false;
        if (slot && slot._setError) slot._setError("Please upload this document.");
      }
    });
    return ok;
  }

  function storeKey(bookingID, doc) {
    return bookingID + ":" + doc.doc_type + ":v" + (doc.version || 1);
  }

  /** Booking document record for a newly chosen file. */
  function makeDoc(bookingID, key, file, version, today) {
    var e = ext(file.name) || "pdf";
    return {
      doc_type: key,
      doc_label: D.docType(key).label,
      file_name: file.name,
      file_path: "uploads/bookings/" + bookingID + "/" + key + (version > 1 ? "-v" + version : "") + "." + e,
      file_type: file.type || (e === "pdf" ? "application/pdf" : "image/" + (e === "jpg" ? "jpeg" : e)),
      file_size: file.size,
      doc_status: "Pending",
      doc_remark: "",
      uploaded_at: today,
      version: version || 1
    };
  }

  /** Keep the files in the browser. Resolves when all are stored (errors are ignored). */
  function saveFiles(bookingID, docs, files) {
    return Promise.all(docs.map(function (d) {
      var f = files[d.doc_type];
      if (!f || !window.URH_FILES) return null;
      return window.URH_FILES.put(storeKey(bookingID, d), f).catch(function () { return null; });
    }));
  }

  /**
   * URL to show a document. prefix = path back to the site root ("" or "../").
   * Resolves { url, type, revoke } or null when the file is not on this device.
   */
  function fileUrl(bookingID, doc, prefix) {
    var get = window.URH_FILES ? window.URH_FILES.get(storeKey(bookingID, doc)) : Promise.resolve(null);
    return get.then(function (blob) {
      if (blob) {
        var u = URL.createObjectURL(blob);
        return { url: u, type: blob.type || doc.file_type, revoke: function () { URL.revokeObjectURL(u); } };
      }
      if (/^assets\//.test(doc.file_path || "")) return { url: (prefix || "") + doc.file_path, type: doc.file_type, revoke: function () {} };
      return null;
    });
  }

  /** Markup for a preview: image or PDF viewer. */
  function previewHtml(res, doc) {
    if (!res) {
      return '<div class="dash-doc-missing"><i class="fas fa-file-circle-question" aria-hidden="true"></i>' +
        "<strong>File not available on this device</strong>" +
        "<span>In the demo, uploaded files are kept in the browser that uploaded them. Open the site in the same browser to preview it.</span></div>";
    }
    var pdf = /pdf/i.test(res.type || doc.file_type || "") || /\.pdf$/i.test(doc.file_name || "");
    return pdf
      ? '<iframe class="dash-doc-frame" src="' + esc(res.url) + '" title="' + esc(doc.doc_label || "Document") + '"></iframe>'
      : '<img class="dash-doc-img" src="' + esc(res.url) + '" alt="' + esc(doc.doc_label || "Document") + '">';
  }

  window.URH_DOCS = {
    fmtSize: fmtSize,
    check: check,
    iconFor: iconFor,
    slotHtml: slotHtml,
    bind: bind,
    requireAll: requireAll,
    makeDoc: makeDoc,
    saveFiles: saveFiles,
    fileUrl: fileUrl,
    previewHtml: previewHtml,
    storeKey: storeKey
  };
})(window);
