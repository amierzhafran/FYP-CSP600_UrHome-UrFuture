/**
 * URHOME URFUTURE — PLANNED MYSQL SCHEMA (from the CSP600 ERD, Figure 3.3)
 * --------------------------------------------------------------------------
 * Used by admin/dev-preview.php to show the schema, the mock records and a
 * generated SQL script. When you build the backend, the SQL from the
 * Developer Preview page can be imported into phpMyAdmin (XAMPP) as-is.
 *
 * "inErd: false" marks a proposed extension that is NOT in the proposal ERD.
 */
(function (window) {
  "use strict";

  var TABLES = [
    {
      name: "ADMIN", store: "ADMIN", key: "adminID", inErd: true, icon: "fas fa-user-shield",
      desc: "Property developers or sellers who manage the system.",
      columns: [
        { name: "adminID",       type: "VARCHAR(10)",  key: "PK", nullable: false, desc: "Admin ID, e.g. AD001" },
        { name: "adminName",     type: "VARCHAR(100)", nullable: false, desc: "Full name" },
        { name: "adminEmail",    type: "VARCHAR(100)", key: "UQ", nullable: false, desc: "Login email (unique)" },
        { name: "adminPassword", type: "VARCHAR(255)", nullable: false, desc: "Stored with password_hash() in PHP" },
        { name: "adminPhone",    type: "VARCHAR(15)",  nullable: true,  desc: "Contact number (added for the admin profile)" },
        { name: "adminRole",     type: "ENUM('Head Admin','Property Admin','Customization Admin')", nullable: false, desc: "Access level of the one Admin actor: Head Admin = everything; Property Admin = own properties and their bookings; Customization Admin = design requests and designers (added)" }
      ]
    },
    {
      name: "BUYER", store: "BUYER", key: "buyerID", inErd: true, icon: "fas fa-user-group",
      desc: "Customers looking for properties.",
      columns: [
        { name: "buyerID",          type: "VARCHAR(10)",   key: "PK", nullable: false, desc: "Buyer ID, e.g. U-0001" },
        { name: "buyerFName",       type: "VARCHAR(50)",   nullable: false, desc: "First name" },
        { name: "buyerLName",       type: "VARCHAR(50)",   nullable: true,  desc: "Last name" },
        { name: "buyerICNumber",    type: "CHAR(14)",      key: "UQ", nullable: true, desc: "MyKad number 000000-00-0000" },
        { name: "buyerGender",      type: "ENUM('Male','Female')", nullable: true, desc: "Gender" },
        { name: "buyerPhoneNumber", type: "VARCHAR(15)",   nullable: true,  desc: "Contact number" },
        { name: "buyerAddress",     type: "VARCHAR(255)",  nullable: true,  desc: "Postal address" },
        { name: "buyerEmail",       type: "VARCHAR(100)",  key: "UQ", nullable: false, desc: "Login email (unique)" },
        { name: "buyerPassword",    type: "VARCHAR(255)",  nullable: false, desc: "Stored with password_hash() in PHP" },
        { name: "buyerSalary",      type: "DECIMAL(10,2)", nullable: true,  desc: "Monthly salary (RM)" }
      ]
    },
    {
      name: "PROPERTIES", store: "PROPERTIES", key: "propertyID", inErd: true, icon: "fas fa-building",
      desc: "All houses and listing data.",
      columns: [
        { name: "propertyID",            type: "VARCHAR(10)",   key: "PK", nullable: false, desc: "Property ID, e.g. P001" },
        { name: "propertyName",          type: "VARCHAR(100)",  nullable: false, desc: "Development name" },
        { name: "propertyType",          type: "VARCHAR(50)",   nullable: false, desc: "Townhouse, Apartment, ..." },
        { name: "propertyLocation",      type: "VARCHAR(150)",  nullable: false, desc: "Area and state" },
        { name: "propertyPrice",         type: "DECIMAL(12,2)", nullable: false, desc: "Lowest (\"from\") price in RM, inclusive of SST" },
        { name: "propertyLotSizeOption", type: "VARCHAR(255)",  nullable: false, desc: "Options joined with '|', e.g. 20 x 65 ft|22 x 70 ft" },
        { name: "propertyStatus",        type: "ENUM('Available','Sold Out')", nullable: false, desc: "Sold Out when no units are left" },
        { name: "adminID",               type: "VARCHAR(10)",   key: "FK", ref: "ADMIN(adminID)", nullable: false, desc: "Admin who manages the listing" },
        { name: "propertyTotalLots",     type: "INT UNSIGNED",  nullable: false, desc: "Total units in the development (added for unit availability)" },
        { name: "propertyAvailableLots", type: "INT UNSIGNED",  nullable: false, desc: "Units still open; goes down when a booking is Confirmed (added)" },
        { name: "propertyStage",         type: "ENUM('In Development','Completed')", nullable: false, desc: "In Development = under construction (added)" },
        { name: "construction_progress", type: "TINYINT",       nullable: false, desc: "Construction stages finished, 0-8 (foundation ... roads); drives the buyer's progress billing (added)" },
        { name: "unit_prefix",           type: "VARCHAR(3)",    nullable: false, desc: "Start of this property's unit IDs, e.g. A (Anggerik), B (Angsana) ... H (Seroja) (added)" },
        { name: "unit_code_style",       type: "ENUM('letters','numbers')", nullable: false, desc: "How unit types are coded: letters BA, BB1 (Angsana) or numbers D1, D2 (Mawar) (added)" },
        { name: "propertyPriceBasis",    type: "ENUM('single','stage','type')", nullable: false, desc: "One price, Early Booked / After Finished, or per unit type (added)" },
        { name: "site_office_name",      type: "VARCHAR(120)",  nullable: false, desc: "Where buyers collect their keys, e.g. Angsana Park Site Office (added)" },
        { name: "site_office_address",   type: "VARCHAR(255)",  nullable: false, desc: "Address printed on the Key Collection Pass (added)" },
        { name: "officer_in_charge",     type: "VARCHAR(100)",  nullable: false, desc: "Officer who hands over the keys, e.g. Puan Nurul (added)" }
      ]
    },
    {
      name: "BOOKINGS", store: "BOOKINGS", key: "bookingID", inErd: true, icon: "fas fa-calendar-check",
      desc: "Transaction details when a Buyer books a Property.",
      columns: [
        { name: "bookingID",       type: "VARCHAR(10)",  key: "PK", nullable: false, desc: "Booking ID, e.g. BK001" },
        { name: "bookingDate",     type: "DATE",         nullable: false, desc: "Date the booking was made" },
        { name: "bookingStatus",   type: "ENUM('Pending','Action Required','Approved','Confirmed','Rejected','Cancelled')", nullable: false, desc: "Pending = waiting for admin verification; Action Required = a document must be re-uploaded; Confirmed releases the booking slip" },
        { name: "selectedLotSize", type: "VARCHAR(50)",  nullable: false, desc: "One of the property's lot size options" },
        { name: "selectedDesign",  type: "VARCHAR(255)", nullable: false, desc: "Standard layout or customized design" },
        { name: "buyerID",         type: "VARCHAR(10)",  key: "FK", ref: "BUYER(buyerID)", nullable: false, desc: "Buyer who made the booking" },
        { name: "propertyID",      type: "VARCHAR(10)",  key: "FK", ref: "PROPERTIES(propertyID)", nullable: false, desc: "Property that was booked" },
        { name: "marital_status",  type: "ENUM('Single','Married','Divorced / Widowed')", nullable: false, desc: "Buyer's marital status (added)" },
        { name: "is_joint_spouse", type: "TINYINT(1)",   nullable: false, desc: "1 = spouse is a joint applicant / co-owner (added)" },
        { name: "spouse_name",     type: "VARCHAR(100)", nullable: true,  desc: "Spouse full name, when joint (added)" },
        { name: "spouse_ic",       type: "CHAR(14)",     nullable: true,  desc: "Spouse MyKad number, when joint (added)" },
        { name: "spouse_phone",    type: "VARCHAR(15)",  nullable: true,  desc: "Spouse phone, when joint (added)" },
        { name: "spouse_income",   type: "DECIMAL(10,2)", nullable: true, desc: "Spouse monthly income in RM, when joint (added)" },
        { name: "ownership_split", type: "ENUM('50% / 50% Equal Share','70% / 30%','60% / 40%','100% Primary Buyer')", nullable: false, desc: "Ownership share between buyer and spouse (added)" },
        { name: "payment_method",  type: "ENUM('Bank Loan','Cash')", nullable: false, desc: "How the buyer will pay (added)" },
        { name: "preferred_bank",  type: "VARCHAR(30)",  nullable: true,  desc: "Maybank, CIMB, Public Bank, RHB, Bank Islam or LPPSA, for a loan (added)" },
        { name: "loan_tenure",     type: "TINYINT UNSIGNED", nullable: true, desc: "Loan tenure in years, for a loan (added)" },
        { name: "admin_remarks",   type: "TEXT",         nullable: true,  desc: "Admin's note to the buyer after checking the documents (added)" },
        { name: "approved_at",            type: "DATE",         nullable: true,  desc: "Date of approval; start of the timeline (added)" },
        { name: "handover_status",        type: "ENUM('Not Ready','Ready for Key Collection','Appointment Scheduled','Keys Collected')", nullable: false, desc: "Key handover progress, set by the admin (added)" },
        { name: "handover_location_type", type: "ENUM('site_office','hq_office','owner_lot')", nullable: true, desc: "Where the keys are handed over (added)" },
        { name: "key_claim_code",         type: "VARCHAR(24)",  nullable: true,  desc: "Unique code on the pass, e.g. KEY-URH-2026-0042 (added)" },
        { name: "key_appointment_date",   type: "DATE",         nullable: true,  desc: "Key collection date picked by the buyer (added)" },
        { name: "key_time_slot",          type: "VARCHAR(30)",  nullable: true,  desc: "e.g. 10:30 am - 12:00 pm (added)" },
        { name: "keys_collected_at",      type: "DATE",         nullable: true,  desc: "Set by the admin after the in-person handover (added)" }
      ]
    }
  ];

  var EXTENSIONS = [
    {
      name: "PROPERTY_PRICE", store: null, key: "priceID", inErd: false, icon: "fas fa-tags",
      desc: "Proposed extension: price tiers per property, inclusive of SST (stored inside PROPERTIES.propertyPriceOptions in the mock data).",
      rows: function (db) {
        var out = [];
        (db.PROPERTIES || []).forEach(function (p) {
          (p.propertyPriceOptions || []).forEach(function (o) {
            out.push({ priceID: out.length + 1, propertyID: p.propertyID, priceLabel: o.label, priceAmount: o.price,
              appliesTo: o.appliesTo || null, unitCount: o.units === undefined ? null : o.units, unitsSold: o.sold === undefined ? null : o.sold });
          });
        });
        return out;
      },
      columns: [
        { name: "priceID",      type: "INT UNSIGNED AUTO_INCREMENT", key: "PK", nullable: false, desc: "Price row number" },
        { name: "propertyID",   type: "VARCHAR(10)",   key: "FK", ref: "PROPERTIES(propertyID)", nullable: false, desc: "Property the price belongs to" },
        { name: "priceLabel",   type: "VARCHAR(50)",   nullable: false, desc: "e.g. Early Booked, Booking After Finished, Type A, Type A1" },
        { name: "priceAmount",  type: "DECIMAL(12,2)", nullable: false, desc: "Price in RM, inclusive of SST" },
        { name: "appliesTo",    type: "ENUM('In Development','Completed')", nullable: true, desc: "For stage pricing: when this price applies" },
        { name: "unitCount",    type: "INT UNSIGNED",  nullable: true, desc: "For type pricing: units of this type" },
        { name: "unitsSold",    type: "INT UNSIGNED",  nullable: true, desc: "For type pricing: units already sold" }
      ]
    },
    {
      name: "BOOKING_DOCUMENT", store: null, key: "documentID", inErd: false, icon: "fas fa-file-shield",
      desc: "Proposed extension: documents uploaded with a booking and checked by the admin (stored inside BOOKINGS.documents in the mock data; files go to uploads/bookings/<bookingID>/).",
      rows: function (db) {
        var out = [], n = 0;
        (db.BOOKINGS || []).forEach(function (b) {
          (b.documents || []).forEach(function (d) {
            n += 1;
            out.push(Object.assign({ documentID: n, bookingID: b.bookingID }, d));
          });
        });
        return out;
      },
      columns: [
        { name: "documentID",  type: "INT UNSIGNED AUTO_INCREMENT", key: "PK", nullable: false, desc: "Document number" },
        { name: "bookingID",   type: "VARCHAR(10)",  key: "FK", ref: "BOOKINGS(bookingID)", nullable: false, desc: "Booking the document belongs to" },
        { name: "doc_type",    type: "ENUM('mykad','income','marriage','spouse','deposit')", nullable: false, desc: "Which upload slot" },
        { name: "doc_label",   type: "VARCHAR(100)", nullable: false, desc: "e.g. Primary Buyer MyKad (Front & Back)" },
        { name: "file_name",   type: "VARCHAR(255)", nullable: false, desc: "Original file name" },
        { name: "file_path",   type: "VARCHAR(255)", nullable: false, desc: "Saved path, e.g. uploads/bookings/BK007/mykad.pdf" },
        { name: "file_type",   type: "VARCHAR(50)",  nullable: false, desc: "application/pdf, image/jpeg or image/png" },
        { name: "file_size",   type: "INT UNSIGNED", nullable: false, desc: "Bytes (max 5 MB)" },
        { name: "doc_status",  type: "ENUM('Pending','Valid','Invalid')", nullable: false, desc: "Set by the admin" },
        { name: "doc_remark",  type: "VARCHAR(255)", nullable: true,  desc: "Why the document is invalid" },
        { name: "uploaded_at", type: "DATE",         nullable: false, desc: "Date uploaded" },
        { name: "version",     type: "TINYINT UNSIGNED", nullable: false, desc: "1 = first upload, 2+ = re-uploads" }
      ]
    },
    {
      name: "DESIGNER", store: "DESIGNER", key: "designerID", inErd: false, icon: "fas fa-pen-ruler",
      desc: "Proposed extension: designers who review customized home designs. Must be verified by an admin.",
      columns: [
        { name: "designerID",        type: "VARCHAR(10)",  key: "PK", nullable: false, desc: "Designer ID, e.g. DS001" },
        { name: "designerName",      type: "VARCHAR(100)", nullable: false, desc: "Full name" },
        { name: "designerEmail",     type: "VARCHAR(100)", key: "UQ", nullable: false, desc: "Login email (unique)" },
        { name: "designerPassword",  type: "VARCHAR(255)", nullable: false, desc: "Stored with password_hash() in PHP" },
        { name: "designerPhone",     type: "VARCHAR(15)",  nullable: true,  desc: "Contact number" },
        { name: "designerSpecialty", type: "VARCHAR(255)", nullable: false, desc: "Tags joined with '|', e.g. Interior|Floor Plan" },
        { name: "designerStatus",    type: "ENUM('Pending Verification','Verified')", nullable: false, desc: "Set by the admin" }
      ]
    },
    {
      name: "CUSTOMIZATION", store: "CUSTOMIZATION", key: "customizationID", inErd: false, icon: "fas fa-vector-square",
      desc: "Proposed extension: a buyer's finished Floorly design sent for designer review.",
      columns: [
        { name: "customizationID", type: "VARCHAR(10)",   key: "PK", nullable: false, desc: "Request ID, e.g. CU001" },
        { name: "designName",      type: "VARCHAR(100)",  nullable: false, desc: "Name of the Floorly design" },
        { name: "buyerNotes",      type: "TEXT",          nullable: true,  desc: "What the buyer wants changed" },
        { name: "planImage",       type: "VARCHAR(255)",  nullable: true,  desc: "Path to the plan image" },
        { name: "submittedDate",   type: "DATE",          nullable: false, desc: "Date sent from Floorly" },
        { name: "status",          type: "ENUM('Pending Assignment','Assigned','In Review','Revision Needed','Approved')", nullable: false, desc: "Review progress" },
        { name: "costEstimate",    type: "DECIMAL(12,2)", nullable: true,  desc: "Set by the designer (RM)" },
        { name: "buyerID",         type: "VARCHAR(10)",   key: "FK", ref: "BUYER(buyerID)", nullable: false, desc: "Buyer who made the design" },
        { name: "propertyID",      type: "VARCHAR(10)",   key: "FK", ref: "PROPERTIES(propertyID)", nullable: true, desc: "Left empty: Floorly designs are the buyer's own designs (existing homes can't be customized)" },
        { name: "bookingID",       type: "VARCHAR(10)",   key: "FK", ref: "BOOKINGS(bookingID)", nullable: true, desc: "Left empty: existing-home bookings always use the developer's standard layout" },
        { name: "designerID",      type: "VARCHAR(10)",   key: "FK", ref: "DESIGNER(designerID)", nullable: true, desc: "Assigned by the admin" },
        { name: "lot_label",       type: "VARCHAR(40)",   nullable: true,  desc: "Bungalow lot chosen in Floorly, e.g. Standard Banglo Lot (added)" },
        { name: "lot_width_ft",    type: "DECIMAL(6,1)",  nullable: true,  desc: "Lot width in feet (added)" },
        { name: "lot_length_ft",   type: "DECIMAL(6,1)",  nullable: true,  desc: "Lot length in feet (added)" },
        { name: "lot_sqft",        type: "INT UNSIGNED",  nullable: true,  desc: "Lot land area in sq ft (added)" },
        { name: "is_free_design",  type: "TINYINT(1)",    nullable: false, desc: "1 = designed without a lot first (Free Design Mode), lot confirmed when sent (added)" },
        { name: "floor_count",     type: "TINYINT UNSIGNED", nullable: false, desc: "Number of floors, 1 to 4 (added)" },
        { name: "roof_style",      type: "ENUM('hip','gable','flat','none')", nullable: false, desc: "Roof on the highest floor (added)" },
        { name: "calculated_builtup_sqft",   type: "INT UNSIGNED", nullable: false, desc: "Built-up area from the rooms on every floor in Floorly (added)" },
        { name: "estimated_duration_months", type: "TINYINT UNSIGNED", nullable: false, desc: "6 months minimum, +1 per 500 sq ft above 1,500, +2 with a 2nd floor (added)" },
        { name: "estimated_completion_date", type: "DATE", nullable: true, desc: "approved_at + estimated_duration_months; empty until approved (added)" },
        { name: "estimated_cost_min",        type: "DECIMAL(12,2)", nullable: true, desc: "Automatic building cost: built-up sq ft x lowest rate (added)" },
        { name: "estimated_cost_max",        type: "DECIMAL(12,2)", nullable: true, desc: "Automatic building cost: built-up sq ft x highest rate (added)" },
        { name: "approved_at",            type: "DATE",         nullable: true,  desc: "Date of approval; start of the timeline (added)" },
      ]
    },
    {
      name: "SETTINGS", store: null, key: "settingKey", inErd: false, icon: "fas fa-sliders",
      desc: "Site-wide settings set by the Head Admin, e.g. the building cost rate per sq ft used for automatic estimates (stored in the SETTINGS object in the mock data).",
      rows: function (db) {
        var st = db.SETTINGS || {};
        var info = { build_rate_min: "Lowest building cost rate (RM per sq ft)", build_rate_max: "Highest building cost rate (RM per sq ft)" };
        return Object.keys(info).filter(function (k) { return st[k] !== undefined; }).map(function (k) { return { settingKey: k, settingValue: String(st[k]), settingDesc: info[k] }; });
      },
      columns: [
        { name: "settingKey",   type: "VARCHAR(50)",  key: "PK", nullable: false, desc: "Setting name, e.g. build_rate_min" },
        { name: "settingValue", type: "VARCHAR(255)", nullable: false, desc: "Setting value" },
        { name: "settingDesc",  type: "VARCHAR(255)", nullable: true,  desc: "What the setting does" }
      ]
    },
    {
      name: "REVIEW_MESSAGE", store: null, key: "messageID", inErd: false, icon: "fas fa-comments",
      desc: "Proposed extension: feedback thread between the designer and the buyer (stored inside CUSTOMIZATION.feedback in the mock data).",
      rows: function (db) {
        var out = [];
        (db.CUSTOMIZATION || []).forEach(function (c) {
          (c.feedback || []).forEach(function (f) { out.push({ messageID: out.length + 1, customizationID: c.customizationID, author: f.author, messageText: f.text, messageDate: f.date }); });
        });
        return out;
      },
      columns: [
        { name: "messageID",       type: "INT UNSIGNED AUTO_INCREMENT", key: "PK", nullable: false, desc: "Message number" },
        { name: "customizationID", type: "VARCHAR(10)",  key: "FK", ref: "CUSTOMIZATION(customizationID)", nullable: false, desc: "Request the message belongs to" },
        { name: "author",          type: "ENUM('designer','buyer','system')", nullable: false, desc: "Who wrote it" },
        { name: "messageText",     type: "TEXT",         nullable: false, desc: "Message" },
        { name: "messageDate",     type: "DATE",         nullable: false, desc: "Date sent" }
      ]
    },
    {
      name: "DESIGN_REVISION", store: null, key: "revisionID", inErd: false, icon: "fas fa-code-branch",
      desc: "Proposed extension: each version of a design the buyer uploads (stored inside CUSTOMIZATION.revisions in the mock data).",
      rows: function (db) {
        var out = [];
        (db.CUSTOMIZATION || []).forEach(function (c) {
          (c.revisions || []).forEach(function (r) {
            var imgs = (r.images || []).filter(function (m) { return m.image && !/^data:/.test(m.image); });
            out.push({ revisionID: out.length + 1, customizationID: c.customizationID, version: r.version, revisionNote: r.note, fileName: r.fileName,
              previewImages: imgs.length ? JSON.stringify(imgs) : null, revisionDate: r.date });
          });
        });
        return out;
      },
      columns: [
        { name: "revisionID",      type: "INT UNSIGNED AUTO_INCREMENT", key: "PK", nullable: false, desc: "Revision number" },
        { name: "customizationID", type: "VARCHAR(10)",  key: "FK", ref: "CUSTOMIZATION(customizationID)", nullable: false, desc: "Request the revision belongs to" },
        { name: "version",         type: "INT UNSIGNED", nullable: false, desc: "1, 2, 3, ..." },
        { name: "revisionNote",    type: "TEXT",         nullable: true,  desc: "What the buyer changed" },
        { name: "fileName",        type: "VARCHAR(255)", nullable: true,  desc: "Uploaded file" },
        { name: "previewImages",   type: "JSON",         nullable: true,  desc: "Pictures sent with this version: one per floor and the 3D outside view (added)" },
        { name: "revisionDate",    type: "DATE",         nullable: false, desc: "Date uploaded" }
      ]
    },
    {
      name: "UNIT", store: "UNIT", key: "unitID", inErd: false, icon: "fas fa-door-closed",
      desc: "Every unit of every property with its own ID (e.g. A-001, BB1-011, D2-025, H-018). Units sold in 2026 are Sold with no booking; a confirmed booking holds exactly one unit. Customized banglo designs (own land) have no unit.",
      columns: [
        { name: "unitID",     type: "VARCHAR(10)",   key: "PK", nullable: false, desc: "Unit ID: property prefix + unit-type code + number, e.g. BB1-011" },
        { name: "propertyID", type: "VARCHAR(10)",   key: "FK", ref: "PROPERTIES(propertyID)", nullable: false, desc: "Property the unit belongs to" },
        { name: "unitType",   type: "VARCHAR(50)",   nullable: false, desc: "Unit type, e.g. Type B1, Venosa" },
        { name: "unitNo",     type: "SMALLINT UNSIGNED", nullable: false, desc: "Running number inside its type: 1, 2, 3 ..." },
        { name: "unitStatus", type: "ENUM('Available','Sold')", nullable: false, desc: "Available, or Sold (sold in 2026, or held by a confirmed booking made through UrHome UrFuture from 2026)" },
        { name: "bookingID",  type: "VARCHAR(10)",   key: "FK", ref: "BOOKINGS(bookingID)", nullable: true, desc: "Confirmed booking holding this unit (NULL = no UrHome booking)" },
        { name: "unitPrice",  type: "DECIMAL(12,2)", nullable: false, desc: "Current price of this unit in RM, incl. SST" },
        { name: "ownerName",      type: "VARCHAR(120)", nullable: true, desc: "Owner of a sold unit: the UrHome UrFuture buyer, or a name from the owner register for units sold in 2026 (not an account)" },
        { name: "jointOwnerName", type: "VARCHAR(120)", nullable: true, desc: "Second owner on a joint purchase, e.g. husband / wife (NULL when one owner)" },
        { name: "ownerEmail",     type: "VARCHAR(120)", nullable: true, desc: "Owner's contact email" },
        { name: "purchaseYear",   type: "YEAR",         nullable: true, desc: "Year the unit was bought" },
        { name: "ownerBuyerID",   type: "VARCHAR(10)",  key: "FK", ref: "BUYER(buyerID)", nullable: true, desc: "Owner's buyer account, if they have one (e.g. U-0001); NULL for owners without an account" }
      ]
    },
    {
      name: "OWNERSHIP_DOCUMENT", store: null, key: "documentID", inErd: false, icon: "fas fa-file-contract",
      desc: "Proof that an owner bought a unit (SPA, vacant possession letter, land title). Every owner shares one plain stamped sample set (joint or single, no real names); no unit number or property name is printed.",
      rows: function (db) {
        var out = [];
        Object.keys(db.UNIT_OWNERS || {}).forEach(function (uid) {
          window.URH_DB.ownershipDocsFor(uid, db.UNIT_OWNERS[uid]).forEach(function (d) {
            out.push({ documentID: out.length + 1, unitID: uid, docType: d.docType, docLabel: d.label, referenceNo: d.ref || null, issuedDate: d.date || null, filePath: d.file });
          });
        });
        return out;
      },
      columns: [
        { name: "documentID",  type: "INT UNSIGNED",  key: "PK", nullable: false, desc: "Auto number" },
        { name: "unitID",      type: "VARCHAR(10)",   key: "FK", ref: "UNIT(unitID)", nullable: false, desc: "Unit the document proves ownership of, e.g. H-001" },
        { name: "docType",     type: "ENUM('spa','vp','title','receipt','other')", nullable: false, desc: "spa = Sale & Purchase Agreement, vp = vacant possession / key handover letter, title = land title (geran)" },
        { name: "docLabel",    type: "VARCHAR(120)",  nullable: false, desc: "Name shown to people" },
        { name: "referenceNo", type: "VARCHAR(40)",   nullable: true,  desc: "Reference number printed on the document" },
        { name: "issuedDate",  type: "DATE",          nullable: true,  desc: "Date on the document" },
        { name: "filePath",    type: "VARCHAR(255)",  nullable: false, desc: "File in the project, e.g. assets/demo-docs/ownership/sample-joint-land-title.pdf" }
      ]
    },
    {
      name: "NOTIFICATION", store: "NOTIFICATION", key: "notificationID", inErd: false, icon: "fas fa-bell",
      desc: "Proposed extension: alerts for buyers (booking / design approved with the estimated completion date, keys ready, appointment confirmed).",
      columns: [
        { name: "notificationID", type: "VARCHAR(10)",  key: "PK", nullable: false, desc: "Notification ID, e.g. N001" },
        { name: "buyerID",        type: "VARCHAR(10)",  key: "FK", ref: "BUYER(buyerID)", nullable: false, desc: "Buyer who receives it" },
        { name: "notif_type",     type: "ENUM('booking_approved','customization_approved','key_ready','key_appointment','keys_collected')", nullable: false, desc: "What happened" },
        { name: "title",          type: "VARCHAR(120)", nullable: false, desc: "Short heading" },
        { name: "message",        type: "TEXT",         nullable: false, desc: "e.g. Congrats! Your property booking has been approved. Estimated completion: ..." },
        { name: "link",           type: "VARCHAR(255)", nullable: true,  desc: "Page to open, e.g. my-bookings.php?id=BK001" },
        { name: "related_id",     type: "VARCHAR(40)",  nullable: true,  desc: "Booking or customization ID" },
        { name: "is_read",        type: "TINYINT(1)",   nullable: false, desc: "1 once the buyer opens it" },
        { name: "created_at",     type: "DATETIME",     nullable: false, desc: "When it was sent" }
      ]
    }
  ];

  var RELATIONSHIPS = [
    { from: "ADMIN", to: "PROPERTIES", label: "manages", card: "1 : N", note: "PROPERTIES.adminID references ADMIN" },
    { from: "BUYER", to: "BOOKINGS", label: "makes", card: "1 : N", note: "BOOKINGS.buyerID references BUYER" },
    { from: "PROPERTIES", to: "BOOKINGS", label: "has", card: "1 : N", note: "BOOKINGS.propertyID references PROPERTIES" },
    { from: "PROPERTIES", to: "UNIT", label: "has", card: "1 : N", note: "UNIT.propertyID references PROPERTIES (every unit has an ID)" },
    { from: "UNIT", to: "OWNERSHIP_DOCUMENT", label: "proved by", card: "1 : N", note: "OWNERSHIP_DOCUMENT.unitID references UNIT" },
    { from: "BUYER", to: "UNIT", label: "owns", card: "1 : N", note: "UNIT.ownerBuyerID references BUYER (homes the buyer owns)" },
    { from: "BOOKINGS", to: "UNIT", label: "holds", card: "1 : 0..1", note: "UNIT.bookingID references BOOKINGS (a confirmed booking holds one unit)" },
    { from: "ADMIN", to: "BUYER", label: "manage", card: "1 : N", note: "Shown in the ERD; no foreign key column in BUYER" },
    { from: "PROPERTIES", to: "PROPERTY_PRICE", label: "priced by", card: "1 : N", note: "Extension: PROPERTY_PRICE.propertyID references PROPERTIES" },
    { from: "BOOKINGS", to: "BOOKING_DOCUMENT", label: "has", card: "1 : N", note: "Extension: BOOKING_DOCUMENT.bookingID references BOOKINGS" },
    { from: "BUYER", to: "CUSTOMIZATION", label: "submits", card: "1 : N", note: "Extension: CUSTOMIZATION.buyerID references BUYER" },
    { from: "BUYER", to: "NOTIFICATION", label: "receives", card: "1 : N", note: "Extension: NOTIFICATION.buyerID references BUYER" },
    { from: "DESIGNER", to: "CUSTOMIZATION", label: "reviews", card: "1 : N", note: "Extension: CUSTOMIZATION.designerID references DESIGNER (set by the admin)" },
    { from: "BOOKINGS", to: "CUSTOMIZATION", label: "uses", card: "1 : 0..1", note: "Extension: optional link, not used (existing homes keep the developer design)" },
    { from: "CUSTOMIZATION", to: "REVIEW_MESSAGE", label: "has", card: "1 : N", note: "Extension: feedback thread" },
    { from: "CUSTOMIZATION", to: "DESIGN_REVISION", label: "has", card: "1 : N", note: "Extension: uploaded versions" }
  ];

  function sqlValue(v, col) {
    if (v === null || v === undefined || v === "") return col && col.nullable ? "NULL" : "''";
    if (Array.isArray(v)) v = v.join("|");
    if (typeof v === "number") return String(v);
    return "'" + String(v).replace(/\\/g, "\\\\").replace(/'/g, "''") + "'";
  }

  function createSQL(table) {
    var lines = table.columns.map(function (c) {
      return "  `" + c.name + "` " + c.type + (c.nullable ? " NULL" : " NOT NULL");
    });
    table.columns.forEach(function (c) {
      if (c.key === "PK") lines.push("  PRIMARY KEY (`" + c.name + "`)");
    });
    table.columns.forEach(function (c) {
      if (c.key === "UQ") lines.push("  UNIQUE KEY `uq_" + c.name + "` (`" + c.name + "`)");
    });
    table.columns.forEach(function (c) {
      if (c.key === "FK") {
        var m = c.ref.match(/^(\w+)\((\w+)\)$/);
        lines.push("  CONSTRAINT `fk_" + table.name.toLowerCase() + "_" + c.name + "` FOREIGN KEY (`" + c.name + "`) REFERENCES `" + m[1] + "` (`" + m[2] + "`)" +
          (c.nullable ? " ON DELETE SET NULL" : " ON DELETE RESTRICT") + " ON UPDATE CASCADE");
      }
    });
    return "CREATE TABLE `" + table.name + "` (\n" + lines.join(",\n") + "\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";
  }

  function insertSQL(table, rows) {
    if (!rows || !rows.length) return "-- No rows in " + table.name;
    var cols = table.columns.map(function (c) { return "`" + c.name + "`"; }).join(", ");
    var values = rows.map(function (r) {
      return "  (" + table.columns.map(function (c) { return sqlValue(r[c.name], c); }).join(", ") + ")";
    });
    return "INSERT INTO `" + table.name + "` (" + cols + ") VALUES\n" + values.join(",\n") + ";";
  }

  window.URH_SCHEMA = {
    TABLES: TABLES,
    EXTENSIONS: EXTENSIONS,
    RELATIONSHIPS: RELATIONSHIPS,
    createSQL: createSQL,
    insertSQL: insertSQL,

    /** Full script: database, tables in dependency order, optional sample data. */
    script: function (db, opts) {
      opts = opts || {};
      var tables = TABLES.concat(opts.extensions ? EXTENSIONS : []);
      var out = [
        "-- URHOME URFUTURE: generated by admin/dev-preview.php on " + new Date().toISOString().slice(0, 10),
        "-- Run install.php (or import in phpMyAdmin). Passwords are left empty here: the server sets the sample passwords with password_hash().",
        "",
        "CREATE DATABASE IF NOT EXISTS `urhome_urfuture` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;",
        "USE `urhome_urfuture`;",
        "",
        "SET FOREIGN_KEY_CHECKS = 0;"
      ];
      tables.slice().reverse().forEach(function (t) { out.push("DROP TABLE IF EXISTS `" + t.name + "`;"); });
      out.push("SET FOREIGN_KEY_CHECKS = 1;", "");
      tables.forEach(function (t) { out.push(createSQL(t), ""); });
      if (opts.data && db) {
        out.push("-- Sample data");
        TABLES.concat(opts.extensions ? EXTENSIONS : []).forEach(function (t) {
          if (t.store && db[t.store]) out.push(insertSQL(t, db[t.store]), "");
          else if (typeof t.rows === "function") out.push(insertSQL(t, t.rows(db)), "");
        });
      }
      return out.join("\n");
    }
  };
})(window);
