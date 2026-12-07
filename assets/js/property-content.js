/**
 * URHOME URFUTURE — PROPERTY PAGE CONTENT & PHOTOS (UI phase)
 * --------------------------------------------------------------------------
 * Extra presentation content for property.php (the PropertyGuru-style page).
 * Core listing fields (name, type, location, price, unit types, status) come
 * from URH_DB.PROPERTIES so admin edits show up immediately.
 *
 * PHOTOS: each property folder in  assets\<FOLDER>\  is checked first for:
 *   cover.jpg            large photo on the left of the collage
 *   photo-1 ... photo-6  smaller photos
 *   floorplan-1 ... -4   floor plan / unit layouts
 *   map.png              location map (see tools\make_property_maps.py)
 * Any of .jpg / .jpeg / .png / .webp works. If a file is not there yet, the
 * page uses the image your existing brochure page already shows (fallback),
 * and if that is unavailable too, a themed tile with the property logo.
 */
(function (window) {
  "use strict";

  var M = "";   // all images are local files now

  var CONTENT = {
    P001: {
      folder: "ANGGERIK PARK", brochure: "anggerik-park.php", formerName: "Saujana Idaman",
      tenure: "Freehold", bedrooms: "", bathrooms: "", highlight: "Family residence",
      description: [
        "Anggerik Park is a family-focused townhouse community in Dengkil, Selangor, planned for comfortable everyday living close to schools, shops and major highways.",
        "Each home is designed with practical layouts, a bright living area and a dedicated kitchen space, giving young families room to grow."
      ],
      features: ["Gated & guarded", "Near highways", "Family-friendly layout", "Freehold title"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/ANGGERIK%20PARK/galeri1.jpg",
        photos: ["assets/ANGGERIK%20PARK/galeri3.jpg", "assets/ANGGERIK%20PARK/galeri2.jpg",
                 "assets/ANGGERIK%20PARK/ruangtamu.jpg", "assets/ANGGERIK%20PARK/kitchen.jpg"],
        floorplans: [["assets/ANGGERIK%20PARK/A-standard.png", "Type A (Standard)"],
                     ["assets/ANGGERIK%20PARK/pelantapak.png", "Site plan"]],
        map: "assets/ANGGERIK%20PARK/location-map.png"
      }
    },
    P002: {
      folder: "ANGSANA PARK", brochure: "angsana-park.php", formerName: "Myra Park",
      tenure: "Freehold", bedrooms: "", bathrooms: "", highlight: "New township living",
      description: [
        "Angsana Park is a freehold serviced apartment development in Nilai Impian, Negeri Sembilan, set within a growing township with easy access to the highway and toll plaza.",
        "Residents enjoy shared facilities, guarded access and an efficient apartment layout suited to first-time buyers and small families."
      ],
      features: ["Serviced apartment", "Township facilities", "Guarded access", "Highway access"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/ANGSANA%20PARK/ara-residence-hero.png",
        photos: ["assets/ANGSANA%20PARK/facade.jpg", "assets/ANGSANA%20PARK/aerielview.jpg",
                 "assets/ANGSANA%20PARK/pool.jpg", "assets/ANGSANA%20PARK/open_lawn.jpg"],
        floorplans: [["assets/ANGSANA%20PARK/floorplan_typeA_mbg.png", "Type A"],
                     ["assets/ANGSANA%20PARK/floorplan_typeB_mbg.png", "Type B"],
                     ["assets/ANGSANA%20PARK/floorplan_typeB1_mbg.png", "Type B1"],
                     ["assets/ANGSANA%20PARK/floorplan_typeB2_mbg.jpg", "Type B2"],
                     ["assets/ANGSANA%20PARK/floorplan_typeB3_mbg.jpg", "Type B3"],
                     ["assets/ANGSANA%20PARK/floorplan_typeC_mbg.png", "Type C"],
                     ["assets/ANGSANA%20PARK/floorplan_typeD_mbg.png", "Type D"],
                     ["assets/ANGSANA%20PARK/floorplan_typeE_mbg.png", "Type E"],
                     ["assets/ANGSANA%20PARK/floorplan_typeF_mbg.jpg", "Type F"],
                     ["assets/ANGSANA%20PARK/facilitiesplan.png", "Facilities plan"]],
        map: "assets/ANGSANA%20PARK/location-map-crop.png",
        mapFull: "assets/ANGSANA%20PARK/location-map.png"   // opens on click: full map with the list of nearby places
      }
    },
    P003: {
      folder: "DAHLIA IDAMAN", brochure: "dahlia-idaman.php", formerName: "Garden Idaman",
      tenure: "Leasehold", bedrooms: "", bathrooms: "", highlight: "Green surroundings",
      description: [
        "Dahlia Idaman is a township residence in Kundang, Rawang, surrounded by greenery with a central park, lake views and play areas within the community.",
        "The homes balance indoor comfort with outdoor living, making them a calm base for families who enjoy nature."
      ],
      features: ["Central park", "Lake view", "Playground", "Guardhouse"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/DAHLIA%20IDAMAN/main-hero.jpg",
        photos: ["assets/DAHLIA%20IDAMAN/garden.png", "assets/DAHLIA%20IDAMAN/interior.png",
                 "assets/DAHLIA%20IDAMAN/lakeview-2.png", "assets/DAHLIA%20IDAMAN/playground-2.png",
                 "assets/DAHLIA%20IDAMAN/interior1-2.png"],
        floorplans: [["assets/DAHLIA%20IDAMAN/floorplan-2.png", "Unit layout"],
                     ["assets/DAHLIA%20IDAMAN/siteplan-2.png", "Site plan"]],
        map: "assets/DAHLIA%20IDAMAN/location-map.png"
      }
    },
    P004: {
      folder: "MAWAR IDAMAN", brochure: "mawar-idaman.php", formerName: "Myra Garden",
      tenure: "Leasehold", bedrooms: "", bathrooms: "", highlight: "Clubhouse & scenic lake",
      description: [
        "Mawar Idaman is a township community in Kundang, Rawang, with a resident clubhouse, a scenic lake and landscaped surroundings.",
        "Two home designs are offered, each with a unique layout and a back lane, inside a gated and guarded neighbourhood."
      ],
      features: ["Exclusive clubhouse", "Gated & guarded", "Scenic lake", "Unique layouts"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/MAWAR%20IDAMAN/myragardens.png",
        photos: ["assets/MAWAR%20IDAMAN/1.grandis-front.jpg",
                 "assets/MAWAR%20IDAMAN/dummy3d_venosa.png",
                 "assets/MAWAR%20IDAMAN/dummy3d_grandis.png"],
        floorplans: [["assets/MAWAR%20IDAMAN/venosa_whole.png", "Venosa"],
                     ["assets/MAWAR%20IDAMAN/grandis_whole.png", "Grandis"],
                     ["assets/MAWAR%20IDAMAN/siteplan.png", "Site plan"]],
        map: "assets/MAWAR%20IDAMAN/mg-maps-2024-transparent.png"
      }
    },
    P005: {
      folder: "MELATI IDAMAN", brochure: "melati-idaman.php", formerName: "Myra Putri",
      tenure: "Leasehold", bedrooms: "3", bathrooms: "2", highlight: "904 sq. ft. apartments",
      description: [
        "Melati Idaman is a low-density apartment community in Desa Pinggiran Putra, Dengkil, about 5 km from Putrajaya.",
        "Every unit offers three bedrooms and two bathrooms in a practical layout, within a gated and guarded development."
      ],
      features: ["Low density", "Gated & guarded", "Near Putrajaya", "3 bedrooms · 2 bathrooms"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/myra-putri-hero.png",
        photos: ["assets/MELATI%20IDAMAN/myraputri.jpg", "assets/MELATI%20IDAMAN/11.jpg"],
        floorplans: [["assets/MELATI%20IDAMAN/floor-plan.png", "Unit layout"],
                     ["assets/MELATI%20IDAMAN/masterplan.png", "Masterplan"]],
        map: "assets/MELATI%20IDAMAN/location-map-melati.png"
      }
    },
    P006: {
      folder: "MELUR IDAMAN", brochure: "melur-idaman.php", formerName: "Myra Meranti",
      tenure: "Freehold", bedrooms: "5", bathrooms: "5", highlight: "Three-storey terrace",
      description: [
        "Melur Idaman offers three-storey terrace homes in a welcoming community in Pulau Meranti, Puchong.",
        "With five bedrooms and five bathrooms, the homes give large families generous space across three floors."
      ],
      features: ["Three storeys", "5 bedrooms · 5 bathrooms", "Freehold title", "Puchong location"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/MELUR%20IDAMAN/main.jpg",
        photos: ["assets/MELUR%20IDAMAN/meranti_frontview.jpg", "assets/MELUR%20IDAMAN/meranti-masterbedroom.jpg"],
        floorplans: [["assets/meranti-interior-design-type-m-plus.png", "Type M Plus interior"]],
        map: "assets/MELUR%20IDAMAN/map.png"
      }
    },
    P007: {
      folder: "ORCHID PARK", brochure: "orchid-park.php", formerName: "Putra Idaman",
      tenure: "Leasehold", bedrooms: "", bathrooms: "", highlight: "Near Putrajaya",
      description: [
        "Orchid Park offers apartment homes in Desa Pinggiran Putra, close to Putrajaya and nearby amenities such as schools, a kindergarten and playgrounds.",
        "Layouts include an accessible (OKU-friendly) variant, and the development is planned around shared green spaces."
      ],
      features: ["Kindergarten", "Playground", "OKU-friendly unit", "Near Putrajaya"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/ORCHID%20PARK/putraidaman.jpg",
        photos: ["assets/ANGGERIK%20PARK/gallery_living_room_2_final_render-01_140525.jpg",
                 "assets/ANGGERIK%20PARK/gallery_bedroom_2_final_render-02_140525.jpg",
                 "assets/ANGGERIK%20PARK/gallery_kindergarten_2_final_render-03_140525.jpg",
                 "assets/ANGGERIK%20PARK/gallery_playground_2_final_render-04_140525.jpg"],
        floorplans: [["assets/ORCHID%20PARK/type-a-en.png", "Type A"],
                     ["assets/ORCHID%20PARK/type-a1-oku-en.png", "Type A1 (OKU unit)"],
                     ["assets/ANGGERIK%20PARK/pelan_tapak.png", "Site plan"]],
        map: "assets/ORCHID%20PARK/location_map_transparent_140525.png"
      }
    },
    P008: {
      folder: "SEROJA PARK", brochure: "seroja-park.php", formerName: "DPP 18",
      tenure: "Leasehold", bedrooms: "", bathrooms: "", highlight: "Limited to 18 homes",
      description: [
        "Seroja Park is a limited collection of only 18 double-storey homes in Desa Pinggiran Putra.",
        "The homes sit beside gardens and a park, with a quiet village feel and good routes to Putrajaya."
      ],
      features: ["Only 18 homes", "Garden & park", "Double storey", "Village setting"],
      designs: ["Standard Layout"],
      fallback: {
        cover: "assets/SEROJA%20PARK/main.jpg",
        photos: ["assets/SEROJA%20PARK/dpp18-front-view.jpg", "assets/SEROJA%20PARK/dpp18-frontview.jpg"],
        floorplans: [["assets/SEROJA%20PARK/dpp18-ground-floor.png", "Ground floor"],
                     ["assets/SEROJA%20PARK/dpp18-first-floor.png", "First floor"],
                     ["assets/SEROJA%20PARK/masterplan.png", "Masterplan"]],
        map: "assets/SEROJA%20PARK/map.png"
      }
    }
  };

  var EXTS = ["jpg", "jpeg", "png", "webp"];

  /** Load the first candidate URL that works; resolves "" if none do. */
  function firstWorking(candidates) {
    return new Promise(function (resolve) {
      var i = 0;
      (function next() {
        if (i >= candidates.length) return resolve("");
        var url = candidates[i++];
        if (!url) return next();
        var img = new Image();
        img.onload = function () { resolve(url); };
        img.onerror = next;
        img.src = url;
      })();
    });
  }

  function folderCandidates(folder, base) {
    return EXTS.map(function (ext) { return "assets/" + folder + "/" + base + "." + ext; });
  }

  /** Content for one property, with defaults for new listings added by the admin. */
  function get(property) {
    var c = CONTENT[property.propertyID];
    if (c) return c;
    var folder = String(property.propertyName || "").toUpperCase();
    return {
      folder: folder, brochure: property.uiPage || "", formerName: "",
      tenure: "-", bedrooms: "-", bathrooms: "-", highlight: property.propertyType,
      description: [property.propertyName + " is a " + String(property.propertyType || "residential").toLowerCase() +
        " development in " + property.propertyLocation + ". Full details will be published by the URHOME URFUTURE team soon."],
      features: [], designs: ["Standard Layout"],
      fallback: { cover: "", photos: [], floorplans: [], map: "" }
    };
  }

  /**
   * Resolve every image slot for a property.
   * prefix: path from the current page to the urhome root ("" for root pages).
   * Returns Promise<{cover, photos[], floorplans[[url,label]], map}>; "" = use themed tile.
   */
  function resolveImages(property, prefix, photoSlots) {
    prefix = prefix || "";
    var c = get(property);
    var fb = c.fallback || {};
    var abs = function (u) { return !u ? "" : /^https?:/.test(u) ? u : prefix + u; };
    var local = function (base) { return folderCandidates(c.folder, base).map(abs); };
    photoSlots = photoSlots || 4;

    var jobs = [firstWorking(local("cover").concat([abs(fb.cover)]))];
    for (var i = 1; i <= photoSlots; i++) {
      jobs.push(firstWorking(local("photo-" + i).concat([abs((fb.photos || [])[i - 1])])));
    }
    var fpCount = Math.max(3, (fb.floorplans || []).length);
    var fpJobs = [];
    for (var j = 1; j <= fpCount; j++) {
      var remote = (fb.floorplans || [])[j - 1];
      fpJobs.push(firstWorking(local("floorplan-" + j).concat([abs(remote ? remote[0] : "")])));
    }
    var mapJob = firstWorking(local("map").concat([abs(fb.map)]));

    return Promise.all([Promise.all(jobs), Promise.all(fpJobs), mapJob]).then(function (r) {
      var floorplans = r[1].map(function (url, idx) {
        var remote = (fb.floorplans || [])[idx];
        return [url, remote ? remote[1] : "Layout " + (idx + 1)];
      }).filter(function (f) { return f[0]; });
      return { cover: r[0][0], photos: r[0].slice(1), floorplans: floorplans, map: r[2] };
    });
  }

  /** Transparent logo for placeholder tiles (your folders have "<NAME> LOGO TRANSPARENT.png"). */
  function tileLogo(property) {
    var l = property.uiLogo || "";
    return /LOGO\.png$/.test(l) ? l.replace(/LOGO\.png$/, "LOGO TRANSPARENT.png") : l;
  }

  /* ------------------------------------------------------------------
     Price, stage and units display (shared by Our Homes, Existing Homes,
     Property Details and Book Now). All prices include SST.
     ------------------------------------------------------------------ */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function rm(n) { return "RM " + Number(n || 0).toLocaleString("en-MY"); }
  var SST_NOTE = "All prices include SST.";

  /** "development" | "completed" | "sold-out" — used by the status filters. */
  function statusKey(p) {
    var pr = window.URH_DB.pricing(p);
    if (pr.soldOut) return "sold-out";
    return p.propertyStage === "In Development" ? "development" : "completed";
  }

  function stageInfo(p) {
    return p.propertyStage === "In Development"
      ? { label: "In Development", sub: "Under construction", cls: "urh-status--development", icon: "fa-person-digging" }
      : { label: "Completed", sub: "Construction finished", cls: "urh-status--completed", icon: "fa-house-circle-check" };
  }

  /** Stage chip + Available / Sold Out chip. */
  function statusChips(p) {
    var s = stageInfo(p), pr = window.URH_DB.pricing(p);
    return '<span class="urh-status ' + s.cls + '">' + esc(s.label) + "</span>" +
      '<span class="urh-status ' + (pr.soldOut ? "urh-status--sold-out" : "urh-status--available") + '">' + (pr.soldOut ? "Sold Out" : "Available") + "</span>";
  }

  function unitsText(p) {
    var pr = window.URH_DB.pricing(p);
    if (pr.soldOut) return "Sold out · all " + pr.total + " units taken";
    return pr.available + " of " + pr.total + " units available";
  }

  /** Rows for a price list: [{ label, price, note, current, left }] */
  function priceRows(p) {
    var pr = window.URH_DB.pricing(p);
    if (pr.basis === "stage") {
      return pr.options.map(function (o) {
        return { label: o.label, price: o.price, note: o.current ? "Price now · " + (o.note || "") : (o.note || ""), current: o.current };
      });
    }
    if (pr.basis === "type") {
      return pr.options.map(function (o) {
        if (!pr.perTypeUnits) return { label: o.label, price: o.price, note: "", current: false };
        return { label: o.label, price: o.price, note: o.available > 0 ? o.available + " of " + o.units + " units left" : "Sold out (" + o.units + " units)", current: false, left: o.available };
      });
    }
    return [{ label: "Price", price: pr.from, note: "", current: true }];
  }

  /** Full price list with the SST note (Property Details, Book Now). */
  function priceListHtml(p) {
    return '<div class="urh-pricebox">' + priceRows(p).map(function (r) {
      return '<div class="urh-pricebox-row' + (r.current ? " is-current" : "") + (r.left === 0 ? " is-out" : "") + '">' +
        "<span>" + esc(r.label) + (r.note ? "<small>" + esc(r.note) + "</small>" : "") + "</span>" +
        "<strong>" + esc(rm(r.price)) + "</strong></div>";
    }).join("") +
    '<p class="urh-sst-note"><i class="fas fa-receipt" aria-hidden="true"></i> ' + SST_NOTE + "</p></div>";
  }

  /** Compact price for listing cards. */
  function cardPriceHtml(p) {
    var pr = window.URH_DB.pricing(p);
    var main = pr.basis === "stage"
      ? '<span class="urh-price-line"><small>' + esc(pr.currentLabel) + "</small>" + esc(rm(pr.current)) + "</span>"
      : '<span class="urh-price-line"><small>' + (pr.basis === "type" ? "From" : "Price") + "</small>" + esc(rm(pr.from)) + "</span>";
    var extra = "";
    if (pr.basis === "stage") {
      var other = pr.options.filter(function (o) { return !o.current; })[0];
      if (other) extra = esc(other.label) + ": " + esc(rm(other.price));
      if ((p.propertyLotSizeOption || []).length === 1) extra = esc(p.propertyLotSizeOption[0]) + " · " + extra;
    } else if (pr.basis === "type") {
      if (pr.options.length > 3) {
        var prices = pr.options.map(function (o) { return Number(o.price); });
        extra = pr.options.length + " unit types · " + esc(rm(Math.min.apply(null, prices))) + " – " + esc(rm(Math.max.apply(null, prices)));
      } else {
        extra = pr.options.map(function (o) { return esc(o.label) + " " + esc(rm(o.price)); }).join(" · ");
      }
    } else if ((p.propertyLotSizeOption || []).length === 1) {
      extra = esc(p.propertyLotSizeOption[0]);
    }
    return '<div class="urh-card-price">' +
      '<div class="urh-card-chips">' + statusChips(p) + "</div>" + main +
      (extra ? '<span class="urh-card-tiers">' + extra + "</span>" : "") +
      '<span class="urh-card-units"><i class="fas fa-building" aria-hidden="true"></i> ' + esc(unitsText(p)) + "</span>" +
      '<span class="urh-card-sst">Inclusive of SST</span>' +
    "</div>";
  }

  window.URH_PROPERTY = {
    CONTENT: CONTENT, get: get, resolveImages: resolveImages, firstWorking: firstWorking, tileLogo: tileLogo,
    SST_NOTE: SST_NOTE, rm: rm, statusKey: statusKey, stageInfo: stageInfo, statusChips: statusChips,
    unitsText: unitsText, priceRows: priceRows, priceListHtml: priceListHtml, cardPriceHtml: cardPriceHtml
  };
})(window);
