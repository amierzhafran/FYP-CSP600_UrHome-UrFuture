/**
 * URHOME URFUTURE — DATA LAYER (saved in MySQL through api/state.php on XAMPP;
 * passwords are kept hashed on the server and are blank here)
 * --------------------------------------------------------------------------
 * Sample records that follow the ERD in the CSP600 proposal (Figure 3.3):
 *   ADMIN      (adminID, adminName, adminEmail, adminPassword, adminPhone*)
 *   BUYER      (buyerID, buyerFName, buyerLName, buyerICNumber, buyerGender,
 *               buyerPhoneNumber, buyerAddress, buyerEmail, buyerPassword, buyerSalary)
 *   PROPERTIES (propertyID, propertyName, propertyType, propertyLocation,
 *               propertyPrice, propertyLotSizeOption, propertyStatus, adminID,
 *               propertyTotalLots*, propertyAvailableLots*, propertyStage*,
 *               propertyPriceBasis*, propertyPriceOptions*)
 *   All prices include SST. propertyPrice is the lowest ("from") price.
 *   propertyPriceBasis: "single" | "stage" (Early Booked vs Booking After
 *   Finished) | "type" (one price per unit type; a unit count per type is optional).
 *   propertyLotSizeOption holds the UNIT TYPES a buyer can choose (e.g. Type A,
 *   Venosa); the ERD column name is kept, the value is now the chosen type.
 *   (* = added for the dashboards; not in the proposal ERD yet)
 *   BOOKINGS   (bookingID, bookingDate, bookingStatus, selectedLotSize,
 *               selectedDesign, buyerID, propertyID,
 *               marital_status*, is_joint_spouse*, spouse_name*, spouse_ic*,
 *               spouse_phone*, spouse_income*, ownership_split*, payment_method*,
 *               preferred_bank*, loan_tenure*, admin_remarks*)
 *   Handover / key collection (added): approved_at, handover_status (Not Ready |
 *   Ready for Key Collection | Appointment Scheduled | Keys Collected),
 *   handover_location_type (site_office | hq_office | owner_lot), key_claim_code,
 *   key_appointment_date, key_time_slot, keys_collected_at
 *   PROPERTIES also have site_office_name, site_office_address, officer_in_charge (added).
 *   NOTIFICATION (notificationID, buyerID, notif_type, title, message, link,
 *                 related_id, is_read, created_at) - buyer alerts (added)
 *   bookingStatus: Pending (waiting for admin verification) | Action Required
 *   (a document must be uploaded again) | Approved | Confirmed | Rejected | Cancelled
 *
 * Extension tables for the Designer role (NOT in the proposal ERD yet):
 *   DESIGNER        (designerID, designerName, designerEmail, designerPassword,
 *                    designerPhone, designerSpecialty, designerStatus)
 *   BOOKING_DOCUMENT (stored as BOOKINGS.documents[] in the mock data):
 *                    doc_type, doc_label, file_name, file_path, file_type,
 *                    file_size, doc_status (Pending | Valid | Invalid),
 *                    doc_remark, uploaded_at, version
 *   CUSTOMIZATION   (customizationID, buyerID, propertyID, bookingID, designName,
 *                    buyerNotes, submittedDate, status, designerID, costEstimate,
 *                    calculated_builtup_sqft*, estimated_duration_months*,
 *                    estimated_completion_date*, estimated_cost_min*, estimated_cost_max*,
 *                    approved_at*, handover fields*)
 *                    A Floorly design is the buyer's OWN design: existing homes can't be
 *                    customized, so propertyID and bookingID stay empty.
 *
 * Fields prefixed with "ui" are interface helpers only (images, page links)
 * and are NOT part of the planned MySQL schema.
 *
 * When the PHP + MySQL backend is built, replace URH_DB.get()/save() with
 * fetch() calls to PHP endpoints. Every page reads data only through URH_DB,
 * so the swap happens in this one file.
 */
(function (window) {
  "use strict";

  var STORAGE_KEY = "urh_mock_db_v1";

  var SEED = {
    ADMIN: [
      { adminID: "AD001", adminName: "Amier Zhafran", adminEmail: "amier@urhome.my", adminPassword: "", adminPhone: "012-345 6789",
        adminRole: "Head Admin", uiPhoto: "" },
      { adminID: "AD002", adminName: "Afiq Hirzi", adminEmail: "afiq@urhome.my", adminPassword: "", adminPhone: "013-987 6543",
        adminRole: "Property Admin", uiPhoto: "" },
      { adminID: "AD003", adminName: "Muhd Hilmi", adminEmail: "hilmi@urhome.my", adminPassword: "", adminPhone: "011-2345 8812",
        adminRole: "Property Admin", uiPhoto: "" },
      { adminID: "AD004", adminName: "Adam Qusyairy", adminEmail: "adam@urhome.my", adminPassword: "", adminPhone: "019-660 2741",
        adminRole: "Property Admin", uiPhoto: "" },
      { adminID: "AD005", adminName: "Kim Jiwon @ Liz", adminEmail: "liz@urhome.my", adminPassword: "", adminPhone: "016-558 3907",
        adminRole: "Property Admin", uiPhoto: "" },
      { adminID: "AD006", adminName: "Adib Iman", adminEmail: "adib@urhome.my", adminPassword: "", adminPhone: "017-221 4598",
        adminRole: "Customization Admin", uiPhoto: "" },
      { adminID: "AD007", adminName: "Haiqal Ikram", adminEmail: "haiqal@urhome.my", adminPassword: "", adminPhone: "012-904 6633",
        adminRole: "Customization Admin", uiPhoto: "" }
    ],

    BUYER: [
      /* Demo buyer: owner of Seroja Park H-001 (bought in 2026). Password demo1234. */
      { buyerID: "U-0001", buyerFName: "Amier", buyerLName: "Zhafran", buyerICNumber: "", buyerGender: "", buyerPhoneNumber: "",
        buyerAddress: "", buyerEmail: "amier@email.com", buyerPassword: "", buyerSalary: 0, uiPhoto: "" }
    ],

    PROPERTIES: [
      {
        propertyID: "P001",
        unit_prefix: "A", unit_code_style: "numbers",   // unit IDs: A-001 ...
        propertyName: "Anggerik Park",
        propertyType: "Townhouse",
        propertyLocation: "Dengkil, Selangor",
        propertyPrice: 250000,
        propertyLotSizeOption: ["Type A"],
        propertyStatus: "Available",
        propertyTotalLots: 70,
        propertyAvailableLots: 20,
        propertyStage: "Completed",
        construction_progress: 8,
        propertyPriceBasis: "single",
        propertyPriceOptions: [],
        adminID: "AD002",
        site_office_name: "Anggerik Park Management Office",
        site_office_address: "Anggerik Park Management Office, Jalan Anggerik 1, 43800 Dengkil, Selangor",
        officer_in_charge: "Encik Hafiz",
        uiPage: "anggerik-park.php",
        uiLogo: "assets/ANGGERIK PARK/ANGGERIK PARK LOGO.png"
      },
      {
        propertyID: "P002",
        unit_prefix: "B", unit_code_style: "letters",   // unit IDs: B-001 ...
        propertyName: "Angsana Park",
        propertyType: "Serviced Apartment",
        propertyLocation: "Nilai Impian, Negeri Sembilan",
        propertyPrice: 368300,
        propertyLotSizeOption: ["Type A", "Type B", "Type B1", "Type B2", "Type B3", "Type C", "Type D", "Type E", "Type F"],
        propertyStatus: "Available",
        propertyTotalLots: 108,
        propertyAvailableLots: 20,
        propertyStage: "Completed",
        construction_progress: 8,
        propertyPriceBasis: "type",
        propertyPriceOptions: [
          { label: "Type A", price: 434500, units: 12, sold: 9 },
          { label: "Type B", price: 387100, units: 12, sold: 9 },
          { label: "Type B1", price: 387100, units: 12, sold: 10 },
          { label: "Type B2", price: 372400, units: 12, sold: 10 },
          { label: "Type B3", price: 398500, units: 12, sold: 10 },
          { label: "Type C", price: 394500, units: 12, sold: 10 },
          { label: "Type D", price: 368300, units: 12, sold: 10 },
          { label: "Type E", price: 703100, units: 12, sold: 10 },
          { label: "Type F", price: 421800, units: 12, sold: 10 }
        ],
        adminID: "AD002",
        site_office_name: "Angsana Park Site Office",
        site_office_address: "Angsana Park Site Office, Persiaran Nilai Impian, 71800 Nilai, Negeri Sembilan",
        officer_in_charge: "Puan Nurul",
        uiPage: "angsana-park.php",
        uiLogo: "assets/ANGSANA PARK/ANGSANA PARK LOGO.png"
      },
      {
        propertyID: "P003",
        unit_prefix: "C", unit_code_style: "numbers",   // unit IDs: C-001 ...
        propertyName: "Dahlia Idaman",
        propertyType: "Township Residence",
        propertyLocation: "Kundang, Rawang",
        propertyPrice: 250000,
        propertyLotSizeOption: ["Type A"],
        propertyStatus: "Available",
        propertyTotalLots: 50,
        propertyAvailableLots: 25,
        propertyStage: "In Development",
        construction_progress: 3,   // construction stages finished (0-8), drives progress billing
        propertyPriceBasis: "stage",
        propertyPriceOptions: [
          { label: "Early Booked", price: 250000, appliesTo: "In Development", note: "Book while under construction" },
          { label: "Booking After Finished", price: 300000, appliesTo: "Completed", note: "Book after construction is finished" }
        ],
        adminID: "AD003",
        site_office_name: "Dahlia Idaman Sales & Site Gallery",
        site_office_address: "Dahlia Idaman Sales & Site Gallery, Jalan Kundang Jaya, 48020 Kundang, Rawang, Selangor",
        officer_in_charge: "Encik Farid",
        uiPage: "dahlia-idaman.php",
        uiLogo: "assets/DAHLIA IDAMAN/DAHLIA IDAMAN LOGO.png"
      },
      {
        propertyID: "P004",
        unit_prefix: "D", unit_code_style: "numbers",   // unit IDs: D-001 ...
        propertyName: "Mawar Idaman",
        propertyType: "Township Residence",
        propertyLocation: "Kundang, Rawang",
        propertyPrice: 740700,
        propertyLotSizeOption: ["Venosa", "Grandis"],
        propertyStatus: "Available",
        propertyTotalLots: 50,
        propertyAvailableLots: 20,
        propertyStage: "Completed",
        construction_progress: 8,
        propertyPriceBasis: "type",
        propertyPriceOptions: [
          { label: "Venosa", price: 740700, units: 25, sold: 15 },
          { label: "Grandis", price: 845400, units: 25, sold: 15 }
        ],
        adminID: "AD003",
        site_office_name: "Mawar Idaman Management Office",
        site_office_address: "Mawar Idaman Management Office, Jalan Mawar Idaman, 48020 Kundang, Rawang, Selangor",
        officer_in_charge: "Puan Aisyah",
        uiPage: "mawar-idaman.php",
        uiLogo: "assets/MAWAR IDAMAN/MAWAR IDAMAN LOGO.png"
      },
      {
        propertyID: "P005",
        unit_prefix: "E", unit_code_style: "numbers",   // unit IDs: E-001 ...
        propertyName: "Melati Idaman",
        propertyType: "Apartment",
        propertyLocation: "Desa Pinggiran Putra, Dengkil, Selangor",
        propertyPrice: 820000,
        propertyLotSizeOption: ["Type A"],
        propertyStatus: "Available",
        propertyTotalLots: 100,
        propertyAvailableLots: 40,
        propertyStage: "Completed",
        construction_progress: 8,
        propertyPriceBasis: "single",
        propertyPriceOptions: [],
        adminID: "AD004",
        site_office_name: "Melati Idaman Site Office",
        site_office_address: "Melati Idaman Site Office, Desa Pinggiran Putra, 43800 Dengkil, Selangor",
        officer_in_charge: "Encik Syafiq",
        uiPage: "melati-idaman.php",
        uiLogo: "assets/MELATI IDAMAN/MELATI IDAMAN LOGO.png"
      },
      {
        propertyID: "P006",
        unit_prefix: "F", unit_code_style: "numbers",   // unit IDs: F-001 ...
        propertyName: "Melur Idaman",
        propertyType: "Three-Storey Terrace",
        propertyLocation: "Pulau Meranti, Puchong",
        propertyPrice: 750000,
        propertyLotSizeOption: ["Type M+"],
        propertyStatus: "Available",
        propertyTotalLots: 25,
        propertyAvailableLots: 10,
        propertyStage: "In Development",
        construction_progress: 1,   // construction stages finished (0-8), drives progress billing
        propertyPriceBasis: "stage",
        propertyPriceOptions: [
          { label: "Early Booked", price: 750000, appliesTo: "In Development", note: "Book while under construction" },
          { label: "Booking After Finished", price: 800000, appliesTo: "Completed", note: "Book after construction is finished" }
        ],
        adminID: "AD004",
        site_office_name: "Melur Idaman Sales & Site Gallery",
        site_office_address: "Melur Idaman Sales & Site Gallery, Jalan Pulau Meranti, 47120 Puchong, Selangor",
        officer_in_charge: "Puan Sofea",
        uiPage: "melur-idaman.php",
        uiLogo: "assets/MELUR IDAMAN/MELUR IDAMAN LOGO.png"
      },
      {
        propertyID: "P007",
        unit_prefix: "G", unit_code_style: "numbers",   // unit IDs: G-001 ...
        propertyName: "Orchid Park",
        propertyType: "Apartment",
        propertyLocation: "Desa Pinggiran Putra",
        propertyPrice: 230000,
        propertyLotSizeOption: ["Type A", "Type A1"],
        propertyStatus: "Available",
        propertyTotalLots: 100,
        propertyAvailableLots: 50,
        propertyStage: "Completed",
        construction_progress: 8,
        propertyPriceBasis: "type",
        propertyPriceOptions: [
          { label: "Type A", price: 230000, units: 50, sold: 25 },
          { label: "Type A1", price: 250000, units: 50, sold: 25 }
        ],
        adminID: "AD005",
        site_office_name: "Orchid Park Site Office",
        site_office_address: "Orchid Park Site Office, Desa Pinggiran Putra, 43800 Dengkil, Selangor",
        officer_in_charge: "Encik Danial",
        uiPage: "orchid-park.php",
        uiLogo: "assets/ORCHID PARK/ORCHID PARK LOGO.png"
      },
      {
        propertyID: "P008",
        unit_prefix: "H", unit_code_style: "numbers",   // unit IDs: H-001 ...
        propertyName: "Seroja Park",
        propertyType: "Double-Storey Terrace",
        propertyLocation: "Desa Pinggiran Putra",
        propertyPrice: 500000,
        propertyLotSizeOption: ["Type A"],
        propertyStatus: "Sold Out",
        propertyTotalLots: 18,
        propertyAvailableLots: 0,
        propertyStage: "Completed",
        construction_progress: 8,
        propertyPriceBasis: "single",
        propertyPriceOptions: [],
        adminID: "AD005",
        site_office_name: "Seroja Park Management Office",
        site_office_address: "Seroja Park Management Office, Desa Pinggiran Putra, 43800 Dengkil, Selangor",
        officer_in_charge: "Puan Hani",
        uiPage: "seroja-park.php",
        uiLogo: "assets/SEROJA PARK/SEROJA PARK LOGO.png"
      }
    ],

    BOOKINGS: [],

    /* ---------------- Extension tables (not in the CSP600 ERD yet) ---------------- */

    DESIGNER: [
      { designerID: "DS001", designerName: "Ammar Irfan", designerEmail: "ammar@urhome.my", designerPassword: "", designerPhone: "012-778 1203",
        designerSpecialty: ["Interior", "Floor Plan"], designerStatus: "Verified", uiPhoto: "", uiJoined: "2026-08-04" },
      { designerID: "DS002", designerName: "Wan Iskandar", designerEmail: "iskandar@urhome.my", designerPassword: "", designerPhone: "016-245 8890",
        designerSpecialty: ["Structural", "Floor Plan"], designerStatus: "Verified", uiPhoto: "", uiJoined: "2026-09-12" },
      { designerID: "DS003", designerName: "Danielle Marsh", designerEmail: "danielle@urhome.my", designerPassword: "", designerPhone: "019-332 4410",
        designerSpecialty: ["Interior", "Landscape"], designerStatus: "Verified", uiPhoto: "", uiJoined: "2026-11-21" }
    ],

    /* Status flow: Pending Assignment -> In Review -> Revision Needed / Approved */
    CUSTOMIZATION: [],

    /* Buyer alerts (added): approvals, key collection. Newest first when shown. */
    NOTIFICATION: [],

    /* Site-wide settings set by the admin (added): building cost per sq ft for custom bungalows */
    /* One row per unit of every property (filled from the property counts when the data loads) */
    UNIT: [],
    /* Owner register for units sold in 2026 (names only: not buyer accounts, not actors).
       The system was built in 2026, so every sale is dated 2026.
       Key = unit ID. jointOwnerName is the husband / wife on a joint purchase. */
    UNIT_OWNERS: {
      "H-001": { ownerName: "Amier Zhafran", jointOwnerName: "Nuranisah", ownerEmail: "amier@email.com", purchaseYear: 2026, buyerID: "U-0001" }
    },

    SETTINGS: { build_rate_min: 180, build_rate_max: 250, rate_v2: 1 },

    /* Per-account preferences: key "buyer:U-0001", "admin:AD001", "designer:DS001" */
    PREFS: {}
  };

  /* ------------------------------------------------------------------
     DEMO OWNERS (data version 22): every unit sold in 2026 has an owner
     with a buyer account. Malay, Chinese, Indian, Iban, Kadazan, Sikh,
     Eurasian and Orang Asli names; married couples (husband = owner,
     wife = joint owner) and single owners. Email = first name @email.com.
     Password demo1234 (set by the server: passwords are never kept here).
     unit|buyerID|first name|last name|full name|M/F|IC|phone|salary|joint owner
     ------------------------------------------------------------------ */
  var DEMO_OWNERS = [
    "A-001|U-0002|Muhammad Hanif|bin Mahmud|Muhammad Hanif bin Mahmud|M|891006-02-9411|018-871 2241|7000|",
    "A-002|U-0003|Rahimah|binti Omar|Rahimah binti Omar|F|850411-10-2920|014-957 6333|11250|",
    "A-003|U-0004|Kian Hao|Kok|Kok Kian Hao|M|830703-10-6139|015-979 9615|13250|Kok Wen Xuan",
    "A-004|U-0005|Mohd Razak|bin Omar|Mohd Razak bin Omar|M|690405-02-8741|011-917 7082|6750|Nurul Zarina binti Aziz",
    "A-005|U-0006|Hong Kit|Khoo|Khoo Hong Kit|M|751215-09-2943|011-785 3573|7000|Yap Yee Yan",
    "A-006|U-0007|Boon Liang|Tan|Tan Boon Liang|M|780503-02-1911|013-839 9669|11750|Chan Zi Ting",
    "A-007|U-0008|Ahmad Fadzil|bin Omar|Ahmad Fadzil bin Omar|M|901217-10-1387|019-296 3781|6750|Fatin binti Latif",
    "A-008|U-0009|Ahmad Izzat|bin Omar|Ahmad Izzat bin Omar|M|771211-06-9451|013-638 7411|5750|Nur Sofea binti Ahmad",
    "A-009|U-0010|Haziq|bin Latif|Haziq bin Latif|M|900812-08-9161|017-228 6469|8250|",
    "A-010|U-0011|Yong Loon|Lim|Lim Yong Loon|M|900623-10-2493|012-819 9899|16750|Tan Shu Hui",
    "A-011|U-0012|Hong Siang|Cheah|Cheah Hong Siang|M|870913-06-9171|010-647 4653|10250|Ho Li Hui",
    "A-012|U-0013|Siew Lin|Leong|Leong Siew Lin|F|901116-10-1590|018-326 1506|7500|",
    "A-013|U-0014|Nurul Atiqah|binti Ibrahim|Nurul Atiqah binti Ibrahim|F|881025-05-5368|014-687 8585|6750|",
    "A-014|U-0015|Kalpana|a/p Arumugam|Kalpana a/p Arumugam|F|770914-02-1428|010-684 7604|9750|",
    "A-015|U-0016|Zaki|bin Jaafar|Zaki bin Jaafar|M|920620-09-8941|012-638 3679|8500|",
    "A-016|U-0017|Aqilah|binti Osman|Aqilah binti Osman|F|820921-02-1288|019-530 4851|3750|",
    "A-017|U-0018|Nurul Suhaila|binti Aziz|Nurul Suhaila binti Aziz|F|970411-11-2066|017-363 6667|3500|",
    "A-018|U-0019|Mohd Hazwan|bin Latif|Mohd Hazwan bin Latif|M|700225-14-6007|011-215 7747|17750|Nur Fazira binti Omar",
    "A-019|U-0020|Kuldip|Singh|Kuldip Singh|M|920425-01-9965|018-953 5297|8250|",
    "A-020|U-0021|Nur Marlia|binti Sulaiman|Nur Marlia binti Sulaiman|F|840110-03-5334|012-652 4998|9000|",
    "A-021|U-0022|Kok Kit|Sim|Sim Kok Kit|M|751109-10-2119|014-713 8506|14250|Lee Ai Ling",
    "A-022|U-0023|Ahmad Rizal|bin Zakaria|Ahmad Rizal bin Zakaria|M|870413-02-1855|013-372 2922|17750|Nurul Alya binti Daud",
    "A-023|U-0024|Muhammad Arif|bin Osman|Muhammad Arif bin Osman|M|801210-04-1203|012-918 5714|12000|Nurul Nabila binti Osman",
    "A-024|U-0025|Muhammad Zainal|bin Razak|Muhammad Zainal bin Razak|M|871213-07-5063|014-825 5166|9500|",
    "A-025|U-0026|Yi Siang|Chin|Chin Yi Siang|M|901220-12-1919|017-871 6732|17750|Cheah Mei Lin",
    "A-026|U-0027|Edwin|anak Bujang|Edwin anak Bujang|M|790316-09-4923|013-882 2357|17000|Christina Tangau",
    "A-027|U-0028|Mei Fen|Yeoh|Yeoh Mei Fen|F|770628-14-8308|017-657 4201|4250|",
    "A-028|U-0029|Husna|binti Ahmad|Husna binti Ahmad|F|901101-11-7002|017-851 7107|9250|",
    "A-029|U-0030|Mohd Rashid|bin Abdullah|Mohd Rashid bin Abdullah|M|800411-07-9433|010-590 3462|5250|Nur Syafiqah binti Zakaria",
    "A-030|U-0031|Kah Keong|Sim|Sim Kah Keong|M|691124-04-9671|019-257 5457|8250|Lee Hui Qi",
    "A-031|U-0032|Zhi Yang|Wong|Wong Zhi Yang|M|961215-04-1609|019-773 9006|12000|",
    "A-032|U-0033|Geetha|a/p Krishnan|Geetha a/p Krishnan|F|930615-10-8494|015-834 2735|9250|",
    "A-033|U-0034|Nurul Izzati|binti Latif|Nurul Izzati binti Latif|F|950111-06-9584|017-251 8707|7750|",
    "A-034|U-0035|Farhan|bin Abdullah|Farhan bin Abdullah|M|980917-02-2253|012-770 1199|9250|",
    "A-035|U-0036|Chee Yang|Chong|Chong Chee Yang|M|870612-01-7887|016-509 2808|14000|Leong Zi Wen",
    "A-036|U-0037|Mohd Saiful|bin Kassim|Mohd Saiful bin Kassim|M|950615-10-2181|016-580 6021|6250|",
    "A-037|U-0038|Siti Farhana|binti Omar|Siti Farhana binti Omar|F|941104-14-4442|018-634 1580|9000|",
    "A-038|U-0039|Manjit|Singh|Manjit Singh|M|690121-10-5157|018-230 7801|9750|Rina Alang",
    "A-039|U-0040|Irfan|bin Rahman|Irfan bin Rahman|M|770603-05-5833|017-855 2591|14500|Husna binti Salleh",
    "A-040|U-0041|Jun Wen|Foo|Foo Jun Wen|M|801105-10-1289|016-235 1512|12250|Chin Xin Wen",
    "A-041|U-0042|Hanif|bin Abdullah|Hanif bin Abdullah|M|901019-03-8069|011-907 9232|12000|",
    "A-042|U-0043|Alexander|Gomes|Alexander Gomes|M|720812-06-8559|019-204 8527|16500|Elizabeth anak Saban",
    "A-043|U-0044|Muhammad Azmi|bin Ibrahim|Muhammad Azmi bin Ibrahim|M|850515-12-8861|013-477 7320|4250|Nurul Nabila binti Ismail",
    "A-044|U-0045|Mohd Kamal|bin Osman|Mohd Kamal bin Osman|M|901207-10-1591|019-797 3879|13250|Nur Farhana binti Aziz",
    "A-045|U-0046|Nur Zarina|binti Bakar|Nur Zarina binti Bakar|F|890921-10-1338|015-273 2898|8000|",
    "A-046|U-0047|Li Ting|Low|Low Li Ting|F|970327-11-5958|018-859 1454|11500|",
    "A-047|U-0048|Zhi Siang|Khoo|Khoo Zhi Siang|M|731104-11-3057|018-995 3341|4500|Leong Li Yi",
    "A-048|U-0049|Muhammad Shahrul|bin Ali|Muhammad Shahrul bin Ali|M|690101-10-5369|014-569 1720|16500|Najwa binti Rahman",
    "A-049|U-0050|Mohd Hakim|bin Jaafar|Mohd Hakim bin Jaafar|M|940114-06-1409|015-451 1233|11000|",
    "A-050|U-0051|Liyana|binti Abdullah|Liyana binti Abdullah|F|861112-04-9434|011-588 8188|8750|",
    "BA-001|U-0052|Muhammad Afiq|bin Abdullah|Muhammad Afiq bin Abdullah|M|791018-13-9955|012-714 1417|9500|",
    "BA-002|U-0053|Shafiq|bin Ahmad|Shafiq bin Ahmad|M|900404-10-5627|015-845 2069|12000|",
    "BA-003|U-0054|Azmi|bin Ali|Azmi bin Ali|M|890913-12-7031|011-683 9223|5500|",
    "BA-004|U-0055|Hong Loon|Tan|Tan Hong Loon|M|820715-08-6287|018-651 7486|16000|Tan Siew Hui",
    "BA-005|U-0056|Mohd Azlan|bin Latif|Mohd Azlan bin Latif|M|740906-02-6355|011-957 1772|9750|Nur Haslinda binti Ismail",
    "BA-006|U-0057|Mohd Adlan|bin Daud|Mohd Adlan bin Daud|M|860218-14-4043|014-687 8932|7750|Nurul Aisyah binti Bakar",
    "BA-007|U-0058|Jian Siang|Low|Low Jian Siang|M|850901-05-7999|017-493 3322|11250|",
    "BA-008|U-0059|Joanna|Madius|Joanna Madius|F|971207-14-8040|019-860 5302|5000|",
    "BA-009|U-0060|Daniel|De Souza|Daniel De Souza|M|760819-13-1581|017-481 9907|5250|",
    "BB-001|U-0061|Saiful|bin Ali|Saiful bin Ali|M|810703-13-8743|010-345 5967|16500|Nurul Sofea binti Ibrahim",
    "BB-002|U-0062|Muhammad Nizam|bin Ismail|Muhammad Nizam bin Ismail|M|871207-07-7073|018-543 6530|4250|Nurul Damia binti Ali",
    "BB-003|U-0063|Faiz|bin Razak|Faiz bin Razak|M|821218-06-1723|018-506 7934|11750|",
    "BB-004|U-0064|Jia Yang|Chan|Chan Jia Yang|M|841017-06-5689|016-665 9517|6250|Yeoh Yee Xuan",
    "BB-005|U-0065|Wei Liang|Chua|Chua Wei Liang|M|720825-11-2255|014-375 6722|15250|Lau Wen Fen",
    "BB-006|U-0066|Siti Rahimah|binti Jaafar|Siti Rahimah binti Jaafar|F|920116-12-1642|015-491 5181|10500|",
    "BB-007|U-0067|Zarul|bin Yusof|Zarul bin Yusof|M|780822-13-4565|014-875 1317|11500|",
    "BB-008|U-0068|Amira|binti Hashim|Amira binti Hashim|F|980613-05-6748|016-606 4807|11000|",
    "BB-009|U-0069|Siti Atiqah|binti Hamid|Siti Atiqah binti Hamid|F|760814-01-2892|013-281 8969|12000|",
    "BB1-001|U-0070|Ahmad Faiz|bin Hashim|Ahmad Faiz bin Hashim|M|741217-08-4749|018-664 2269|15250|Siti Syafiqah binti Aziz",
    "BB1-002|U-0071|Roslan|bin Sulaiman|Roslan bin Sulaiman|M|830926-04-3859|010-920 5300|8500|Siti Suhaila binti Aziz",
    "BB1-003|U-0072|Darshan|a/l Ramasamy|Darshan a/l Ramasamy|M|820211-14-2785|011-399 8246|3500|",
    "BB1-004|U-0073|Jia Fen|Cheah|Cheah Jia Fen|F|780326-09-8898|010-209 6536|3250|",
    "BB1-005|U-0074|Ahmad Aiman|bin Ibrahim|Ahmad Aiman bin Ibrahim|M|701113-09-2561|014-281 3165|4000|Nurul Rahimah binti Hamid",
    "BB1-006|U-0075|Muhammad Fikri|bin Ali|Muhammad Fikri bin Ali|M|741010-14-9803|018-239 5460|12250|Nur Aqilah binti Jaafar",
    "BB1-007|U-0076|Stephanie|Fernandez|Stephanie Fernandez|F|920219-14-1618|014-527 2100|9500|",
    "BB1-008|U-0077|Nurul Haslinda|binti Razak|Nurul Haslinda binti Razak|F|830702-08-9562|014-705 8872|8750|",
    "BB1-009|U-0078|Jia Siang|Wong|Wong Jia Siang|M|750824-07-9005|011-805 9852|12500|Yeoh Li Xuan",
    "BB1-010|U-0079|Mohan|a/l Subramaniam|Mohan a/l Subramaniam|M|731023-06-2511|017-476 4423|13250|Geetha a/p Rajoo",
    "BB2-001|U-0080|Zhi Ming|Sim|Sim Zhi Ming|M|900224-06-8761|015-307 1930|4000|Chan Ai Ying",
    "BB2-002|U-0081|Nur Fatin|binti Daud|Nur Fatin binti Daud|F|961210-09-6168|013-971 2950|9250|",
    "BB2-003|U-0082|Ahmad Syahmi|bin Ali|Ahmad Syahmi bin Ali|M|810422-06-5265|015-371 9465|11500|",
    "BB2-004|U-0083|Zhi Loon|Lau|Lau Zhi Loon|M|791227-14-3561|015-687 1657|7000|Lim Mei Hui",
    "BB2-005|U-0084|Vinod|a/l Govindasamy|Vinod a/l Govindasamy|M|680425-10-3961|019-219 1360|18000|Thevi a/p Sinnathamby",
    "BB2-006|U-0085|Tharun|a/l Govindasamy|Tharun a/l Govindasamy|M|780715-05-7719|010-606 2252|14500|Kavitha a/p Nadarajah",
    "BB2-007|U-0086|Hakim|bin Bakar|Hakim bin Bakar|M|861007-10-1213|010-498 7692|14250|Siti Hanis binti Omar",
    "BB2-008|U-0087|Wen Yan|Lau|Lau Wen Yan|F|810525-14-7790|012-542 1513|5750|",
    "BB2-009|U-0088|Akmal|bin Sulaiman|Akmal bin Sulaiman|M|900407-13-8817|015-772 5774|5500|Nur Alya binti Kassim",
    "BB2-010|U-0089|Ahmad Nazrin|bin Zakaria|Ahmad Nazrin bin Zakaria|M|880609-10-1299|012-607 1529|3250|",
    "BB3-001|U-0090|Kamala|a/p Velu|Kamala a/p Velu|F|780312-12-7866|018-526 2730|3500|",
    "BB3-002|U-0091|Mohd Fadzil|bin Ibrahim|Mohd Fadzil bin Ibrahim|M|760312-11-6751|013-386 3682|4750|",
    "BB3-003|U-0092|Ronald|Majinbon|Ronald Majinbon|M|690902-11-6553|019-853 9231|16250|Elizabeth anak Saban",
    "BB3-004|U-0093|Wei Hong|Yeoh|Yeoh Wei Hong|M|810210-05-2387|018-408 7881|13250|Low Zi Hui",
    "BB3-005|U-0094|Najwa|binti Daud|Najwa binti Daud|F|840106-07-4182|010-256 8258|10000|",
    "BB3-006|U-0095|Jegan|a/l Subramaniam|Jegan a/l Subramaniam|M|770314-10-6211|018-979 6080|9000|Divya a/p Ramasamy",
    "BB3-007|U-0096|Nurul Nadia|binti Ahmad|Nurul Nadia binti Ahmad|F|860911-08-1960|014-310 1808|4750|",
    "BB3-008|U-0097|Kok Loon|Foo|Foo Kok Loon|M|890216-14-7433|010-684 7548|7500|Leong Xin Qi",
    "BB3-009|U-0098|Hao Keong|Goh|Goh Hao Keong|M|940823-13-9411|014-369 1107|7750|",
    "BB3-010|U-0099|Haikal|bin Musa|Haikal bin Musa|M|731113-03-7879|015-860 8436|14250|Nurul Rahimah binti Razak",
    "BC-001|U-0100|Ahmad Azmi|bin Ibrahim|Ahmad Azmi bin Ibrahim|M|900427-06-2253|014-656 5722|14500|Nur Nadia binti Rahman",
    "BC-002|U-0101|Nurul Zulaikha|binti Latif|Nurul Zulaikha binti Latif|F|930327-06-9828|018-938 7090|3000|",
    "BC-003|U-0102|Muhammad Fadzil|bin Harun|Muhammad Fadzil bin Harun|M|820821-14-1527|014-840 2187|14500|Siti Nadia binti Daud",
    "BC-004|U-0103|Nirmal|a/l Govindasamy|Nirmal a/l Govindasamy|M|861115-08-5363|018-593 4209|6250|Saranya a/p Raman",
    "BC-005|U-0104|Dinesh|a/l Muthu|Dinesh a/l Muthu|M|850603-13-7665|017-567 8467|5500|Yamuna a/p Rajoo",
    "BC-006|U-0105|Ahmad Haziq|bin Hamid|Ahmad Haziq bin Hamid|M|870615-14-2875|018-333 1951|10250|Azura binti Omar",
    "BC-007|U-0106|Ahmad Khairul|bin Musa|Ahmad Khairul bin Musa|M|770203-12-8395|015-594 7036|17250|Siti Rosnah binti Hassan",
    "BC-008|U-0107|Yong Siang|Low|Low Yong Siang|M|751222-11-1131|013-644 1265|11750|",
    "BC-009|U-0108|Vijay|a/l Velu|Vijay a/l Velu|M|881123-03-3605|011-970 5508|4250|Uma a/p Kandasamy",
    "BC-010|U-0109|Razak|bin Omar|Razak bin Omar|M|790112-12-1991|017-719 6113|7250|",
    "BD-001|U-0110|Shu Hui|Yap|Yap Shu Hui|F|920813-03-1946|017-222 2135|4750|",
    "BD-002|U-0111|Muhammad Najib|bin Hamid|Muhammad Najib bin Hamid|M|890101-10-1983|017-669 4387|7750|Siti Zulaikha binti Harun",
    "BD-003|U-0112|Boon Loon|Wong|Wong Boon Loon|M|900226-10-3607|014-297 6509|7000|",
    "BD-004|U-0113|Kugan|a/l Arumugam|Kugan a/l Arumugam|M|821211-08-1897|015-718 3520|7250|",
    "BD-005|U-0114|Mohd Asyraf|bin Sulaiman|Mohd Asyraf bin Sulaiman|M|771027-07-7289|018-727 5977|7750|Siti Rahimah binti Musa",
    "BD-006|U-0115|Jaswinder|Singh|Jaswinder Singh|M|800907-14-4663|013-899 5762|11500|Melissa De Souza",
    "BD-007|U-0116|Mohd Taufiq|bin Sulaiman|Mohd Taufiq bin Sulaiman|M|880812-09-3387|013-422 9078|16750|Nurul Syafiqah binti Hassan",
    "BD-008|U-0117|Nurul Zarina|binti Ibrahim|Nurul Zarina binti Ibrahim|F|980827-11-2654|012-756 5751|6750|",
    "BD-009|U-0118|Ahmad Razak|bin Kassim|Ahmad Razak bin Kassim|M|820508-09-1939|015-333 5201|7250|Najwa binti Ismail",
    "BD-010|U-0119|Hao Hao|Chua|Chua Hao Hao|M|731012-10-6651|019-861 5707|14500|Kok Shu Qi",
    "BE-001|U-0120|Siti Fatin|binti Latif|Siti Fatin binti Latif|F|980222-10-2842|019-376 9382|11000|",
    "BE-002|U-0121|Ahmad Shafiq|bin Sulaiman|Ahmad Shafiq bin Sulaiman|M|780318-02-4749|017-410 2590|4250|Nur Aisyah binti Ahmad",
    "BE-003|U-0122|Fatin|binti Osman|Fatin binti Osman|F|790303-09-1358|017-592 9886|5000|",
    "BE-004|U-0123|Jia Hong|Lau|Lau Jia Hong|M|900617-14-6029|017-653 6373|6750|",
    "BE-005|U-0124|Ahmad Nizam|bin Osman|Ahmad Nizam bin Osman|M|730724-09-6245|017-480 9163|12000|Liyana binti Salleh",
    "BE-006|U-0125|Fadzil|bin Osman|Fadzil bin Osman|M|940205-08-7809|015-800 4055|7000|",
    "BE-007|U-0126|Nurul Hidayah|binti Rahman|Nurul Hidayah binti Rahman|F|961001-01-3690|016-433 9483|4000|",
    "BE-008|U-0127|Imran|bin Daud|Imran bin Daud|M|840408-14-9361|014-780 5237|7750|",
    "BE-009|U-0128|Siti Izzati|binti Harun|Siti Izzati binti Harun|F|791220-03-9656|010-869 4381|4750|",
    "BE-010|U-0129|Danial|bin Abdullah|Danial bin Abdullah|M|780302-08-5497|017-749 6980|11000|Nur Haslinda binti Omar",
    "BF-001|U-0130|Jian Xuan|Leong|Leong Jian Xuan|M|850723-03-1219|010-666 2451|7500|Khoo Siew Wen",
    "BF-002|U-0131|Hao Fai|Kok|Kok Hao Fai|M|730423-11-1737|010-682 3058|13250|Ong Zi Xuan",
    "BF-003|U-0132|Ahmad Muaz|bin Ali|Ahmad Muaz bin Ali|M|681002-03-9727|019-616 7085|6250|Nurul Zulaikha binti Ali",
    "BF-004|U-0133|Mohd Aiman|bin Kassim|Mohd Aiman bin Kassim|M|960223-13-6943|014-953 9629|10000|",
    "BF-005|U-0134|Ahmad Arif|bin Omar|Ahmad Arif bin Omar|M|780421-10-3635|015-270 1371|9500|",
    "BF-006|U-0135|Chee Xuan|Ho|Ho Chee Xuan|M|870523-14-4101|017-977 5743|4250|Khoo Yee Fen",
    "BF-007|U-0136|Syafiq|bin Hamid|Syafiq bin Hamid|M|721002-02-8981|011-493 4096|16500|Siti Sofea binti Hamid",
    "BF-008|U-0137|Kok Keong|Wong|Wong Kok Keong|M|730121-13-8095|010-358 9048|13000|Chan Wen Yi",
    "BF-009|U-0138|Pravin|a/l Ramasamy|Pravin a/l Ramasamy|M|690305-04-6383|017-329 5218|18000|Puspa a/p Nadarajah",
    "BF-010|U-0139|Muhammad Rizal|bin Jaafar|Muhammad Rizal bin Jaafar|M|871215-09-6219|011-486 6988|10750|Siti Syazwani binti Jaafar",
    "C-001|U-0140|Nicholas|anak Saban|Nicholas anak Saban|M|870218-12-6065|015-545 5599|17250|Natasha Pereira",
    "C-002|U-0141|Grace|anak Lang|Grace anak Lang|F|920325-09-1768|017-840 7925|4750|",
    "C-003|U-0142|Kok Yang|Lee|Lee Kok Yang|M|850524-04-6287|014-877 4370|5250|",
    "C-004|U-0143|Mohd Haikal|bin Osman|Mohd Haikal bin Osman|M|850425-07-8453|012-374 5191|14500|Nurul Marlia binti Osman",
    "C-005|U-0144|Gopal|a/l Sinnathamby|Gopal a/l Sinnathamby|M|780728-14-5391|014-485 7315|15000|Shanti a/p Govindasamy",
    "C-006|U-0145|Shu Fen|Leong|Leong Shu Fen|F|760115-01-9680|019-443 4707|5750|",
    "C-007|U-0146|Hui Ting|Chan|Chan Hui Ting|F|960709-05-6424|014-577 7404|7000|",
    "C-008|U-0147|Yong Ming|Ng|Ng Yong Ming|M|790723-04-9607|012-964 6192|7000|",
    "C-009|U-0148|Muhammad Nazrin|bin Yusof|Muhammad Nazrin bin Yusof|M|690116-03-1325|019-570 5463|5250|Nurul Maisarah binti Hashim",
    "C-010|U-0149|Muhammad Hakim|bin Hashim|Muhammad Hakim bin Hashim|M|730219-04-9291|010-901 3847|14000|Siti Nabila binti Latif",
    "C-011|U-0150|Yogesh|a/l Raman|Yogesh a/l Raman|M|710112-08-8115|015-628 2816|11750|Indira a/p Sinnathamby",
    "C-012|U-0151|Victor|Theseira|Victor Theseira|M|711012-07-9111|012-503 3067|4500|Stephanie Fernandez",
    "C-013|U-0152|Logesh|a/l Raman|Logesh a/l Raman|M|680226-12-1409|019-615 2650|4750|Divya a/p Velu",
    "C-014|U-0153|Mohd Fikri|bin Rahman|Mohd Fikri bin Rahman|M|900223-10-1697|017-943 8718|3500|",
    "C-015|U-0154|Hanis|binti Razak|Hanis binti Razak|F|860827-05-5708|014-862 4837|5000|",
    "C-016|U-0155|Hong Hao|Leong|Leong Hong Hao|M|790403-01-6763|016-362 8892|17250|Foo Wen Hui",
    "C-017|U-0156|Zulkifli|bin Harun|Zulkifli bin Harun|M|820611-10-9225|014-396 8933|16250|Siti Fatin binti Omar",
    "C-018|U-0157|Ming Ming|Ng|Ng Ming Ming|M|871117-05-3803|012-523 2244|15250|Lim Mei Ling",
    "C-019|U-0158|Muhammad Roslan|bin Harun|Muhammad Roslan bin Harun|M|720705-07-3761|015-402 6926|16000|Nur Amira binti Bakar",
    "C-020|U-0159|Samuel|anak Sumbang|Samuel anak Sumbang|M|830723-14-5907|010-542 2935|10750|Joanna Madius",
    "C-021|U-0160|Azlan|bin Hashim|Azlan bin Hashim|M|901120-11-1631|017-460 6884|6750|Siti Fazira binti Omar",
    "C-022|U-0161|Boon Wen|Wong|Wong Boon Wen|M|800306-05-4715|018-783 8160|10500|",
    "C-023|U-0162|Nur Aqilah|binti Hashim|Nur Aqilah binti Hashim|F|810123-10-8658|014-570 2719|10500|",
    "C-024|U-0163|Ahmad Imran|bin Ismail|Ahmad Imran bin Ismail|M|850917-02-8593|010-238 6779|5250|Siti Sofea binti Ali",
    "C-025|U-0164|Yong Heng|Cheah|Cheah Yong Heng|M|821114-10-7059|016-762 6389|6250|Chan Jia Wen",
    "D1-001|U-0165|Siti Shahira|binti Omar|Siti Shahira binti Omar|F|780122-08-9778|019-988 7763|9250|",
    "D1-002|U-0166|Naveen|a/l Subramaniam|Naveen a/l Subramaniam|M|870104-09-1165|014-817 8354|10000|Tamilselvi a/p Sinnathamby",
    "D1-003|U-0167|Lakshmi|a/p Maniam|Lakshmi a/p Maniam|F|761114-01-2362|011-594 8897|4500|",
    "D1-004|U-0168|Suhaila|binti Latif|Suhaila binti Latif|F|771107-12-6800|019-916 2613|9000|",
    "D1-005|U-0169|Hisham|bin Aziz|Hisham bin Aziz|M|760311-12-2855|018-271 6556|13500|Nur Amira binti Hamid",
    "D1-006|U-0170|Badrul|bin Zakaria|Badrul bin Zakaria|M|900111-03-9783|019-287 6087|13000|Husna binti Sulaiman",
    "D1-007|U-0171|Kok Jie|Sim|Sim Kok Jie|M|720728-10-3655|012-358 6276|5250|Wong Hui Xuan",
    "D1-008|U-0172|Siti Najwa|binti Omar|Siti Najwa binti Omar|F|750328-04-1162|019-791 7264|11250|",
    "D1-009|U-0173|Mohd Syafiq|bin Ibrahim|Mohd Syafiq bin Ibrahim|M|800411-09-1895|011-291 4744|12750|Nur Aina binti Hassan",
    "D1-010|U-0174|Luqman|bin Rahman|Luqman bin Rahman|M|710906-09-6419|011-846 5822|7250|Nurul Nadia binti Hamid",
    "D1-011|U-0175|Kian Siang|Lim|Lim Kian Siang|M|870513-14-4715|012-210 2097|3750|",
    "D1-012|U-0176|Kian Hong|Leong|Leong Kian Hong|M|840704-11-2687|010-399 8093|3750|Ho Ai Ying",
    "D1-013|U-0177|Jia Min|Chan|Chan Jia Min|F|760926-14-2566|014-534 4853|5500|",
    "D1-014|U-0178|Ai Xuan|Chin|Chin Ai Xuan|F|940311-12-2976|016-933 5655|11500|",
    "D1-015|U-0179|Mohd Izzat|bin Daud|Mohd Izzat bin Daud|M|840512-08-4749|018-539 6472|5250|Nurul Aina binti Musa",
    "D2-001|U-0180|Nurul Aqilah|binti Rahman|Nurul Aqilah binti Rahman|F|980725-13-6012|012-353 5975|8250|",
    "D2-002|U-0181|Ming Liang|Lim|Lim Ming Liang|M|820214-13-2463|012-941 5777|4500|Wong Zi Xuan",
    "D2-003|U-0182|Ahmad Asyraf|bin Hassan|Ahmad Asyraf bin Hassan|M|831015-12-3951|018-253 6016|4750|Siti Fazira binti Omar",
    "D2-004|U-0183|Selvam|a/l Muthu|Selvam a/l Muthu|M|770613-14-5527|019-924 6516|11500|Kogila a/p Ramasamy",
    "D2-005|U-0184|Nurul Rosnah|binti Abdullah|Nurul Rosnah binti Abdullah|F|940717-11-3018|016-221 5664|11000|",
    "D2-006|U-0185|Mohd Danial|bin Bakar|Mohd Danial bin Bakar|M|780828-03-3549|013-455 3679|7750|Nurul Syafiqah binti Kassim",
    "D2-007|U-0186|Muhammad Irfan|bin Ibrahim|Muhammad Irfan bin Ibrahim|M|721126-10-5453|019-370 1562|11000|Nur Najwa binti Yusof",
    "D2-008|U-0187|Mohd Shahrul|bin Kassim|Mohd Shahrul bin Kassim|M|730726-13-2041|019-885 7625|5750|Nur Aina binti Mahmud",
    "D2-009|U-0188|Taufiq|bin Bakar|Taufiq bin Bakar|M|940208-07-8007|013-817 4253|12000|",
    "D2-010|U-0189|Mohd Muaz|bin Rahman|Mohd Muaz bin Rahman|M|790922-10-3251|012-557 3999|4750|Nurul Shahira binti Rahman",
    "D2-011|U-0190|Wei Jie|Yap|Yap Wei Jie|M|780615-13-1529|013-907 1399|4250|Lim Wen Yan",
    "D2-012|U-0191|Jia Hao|Foo|Foo Jia Hao|M|900314-12-2801|019-875 6155|11250|Lim Shu Lin",
    "D2-013|U-0192|Ahmad Kamal|bin Musa|Ahmad Kamal bin Musa|M|780523-14-8863|012-611 6277|15750|Alya binti Yusof",
    "D2-014|U-0193|Parthiban|a/l Ramasamy|Parthiban a/l Ramasamy|M|710910-08-5443|014-597 8695|13000|Revathi a/p Sinnathamby",
    "D2-015|U-0194|Mugilan|a/l Krishnan|Mugilan a/l Krishnan|M|850610-07-2731|015-339 9509|8000|Tamilselvi a/p Raman",
    "E-001|U-0195|Natasha|Pereira|Natasha Pereira|F|871009-01-1072|014-839 7001|7750|",
    "E-002|U-0196|Nur Nadia|binti Ali|Nur Nadia binti Ali|F|791102-14-1760|014-533 7912|5000|",
    "E-003|U-0197|Ahmad Shahrul|bin Kassim|Ahmad Shahrul bin Kassim|M|760120-13-7283|012-277 7475|13000|Hidayah binti Ahmad",
    "E-004|U-0198|Ahmad Irfan|bin Bakar|Ahmad Irfan bin Bakar|M|690311-14-3969|013-397 8323|16000|Siti Alya binti Rahman",
    "E-005|U-0199|Juliana|Gimbang|Juliana Gimbang|F|821011-06-7460|013-786 6521|7000|",
    "E-006|U-0200|Zi Yan|Cheah|Cheah Zi Yan|F|781227-04-9848|016-413 7584|10250|",
    "E-007|U-0201|Mohd Rizal|bin Zakaria|Mohd Rizal bin Zakaria|M|790211-10-9665|015-438 4466|15250|Siti Shahira binti Sulaiman",
    "E-008|U-0202|Muhammad Haikal|bin Yusof|Muhammad Haikal bin Yusof|M|941128-01-9113|016-776 7132|8000|",
    "E-009|U-0203|Muhammad Yusri|bin Hamid|Muhammad Yusri bin Hamid|M|880923-08-4319|019-878 7017|17750|Siti Sofea binti Latif",
    "E-010|U-0204|Rohan|a/l Raman|Rohan a/l Raman|M|901020-07-8969|016-354 6075|5500|Divya a/p Govindasamy",
    "E-011|U-0205|Xin Ling|Lau|Lau Xin Ling|F|930425-04-7384|011-959 6843|12000|",
    "E-012|U-0206|Hao Siang|Goh|Goh Hao Siang|M|810116-07-3273|014-576 6101|12250|Chin Xin Ling",
    "E-013|U-0207|Malathi|a/p Velu|Malathi a/p Velu|F|941217-04-5616|017-263 8332|9500|",
    "E-014|U-0208|Anthony|Danker|Anthony Danker|M|751027-12-3965|018-821 2618|15000|Rina Alang",
    "E-015|U-0209|Mohd Farhan|bin Kassim|Mohd Farhan bin Kassim|M|710420-13-9453|016-821 3450|12000|Siti Balqis binti Hashim",
    "E-016|U-0210|Johari|bin Hamid|Johari bin Hamid|M|681202-12-8591|012-706 5802|10750|Siti Maisarah binti Sulaiman",
    "E-017|U-0211|Stanley|anak Unggang|Stanley anak Unggang|M|861018-02-3379|018-518 6465|7250|Simran Kaur",
    "E-018|U-0212|Boon Heng|Teoh|Teoh Boon Heng|M|680421-11-2127|012-291 6140|7750|Lau Mei Ying",
    "E-019|U-0213|Ming Xuan|Chong|Chong Ming Xuan|M|680824-10-3133|019-518 1519|6750|Chong Wen Ying",
    "E-020|U-0214|Ahmad Hazwan|bin Mahmud|Ahmad Hazwan bin Mahmud|M|780804-13-4371|011-812 9301|6250|Nur Amira binti Hassan",
    "E-021|U-0215|Afiq|bin Ismail|Afiq bin Ismail|M|920806-05-1211|019-456 3453|5750|",
    "E-022|U-0216|Mohd Syahmi|bin Kassim|Mohd Syahmi bin Kassim|M|750721-14-3923|012-279 3081|8500|Nur Amira binti Harun",
    "E-023|U-0217|Arif|bin Abdullah|Arif bin Abdullah|M|821123-09-8191|018-247 4832|9750|",
    "E-024|U-0218|Seng Loon|Chong|Chong Seng Loon|M|800315-14-8215|016-840 3313|12000|",
    "E-025|U-0219|Nur Aina|binti Musa|Nur Aina binti Musa|F|971128-13-9040|015-876 1013|11500|",
    "E-026|U-0220|Mohd Hafiz|bin Osman|Mohd Hafiz bin Osman|M|840806-12-4733|014-340 2683|11500|Nurul Aqilah binti Rahman",
    "E-027|U-0221|Nur Atiqah|binti Latif|Nur Atiqah binti Latif|F|920828-04-7488|012-321 6260|11500|",
    "E-028|U-0222|Yi Keong|Tan|Tan Yi Keong|M|821224-07-5051|014-288 4362|15000|Liew Xin Ling",
    "E-029|U-0223|Seng Fai|Low|Low Seng Fai|M|721215-10-8885|016-385 5166|16250|Tan Yee Fen",
    "E-030|U-0224|Muhammad Rashid|bin Aziz|Muhammad Rashid bin Aziz|M|820108-14-9691|012-937 4790|16750|Nur Atiqah binti Ahmad",
    "E-031|U-0225|Muhammad Hisham|bin Ibrahim|Muhammad Hisham bin Ibrahim|M|751111-11-1895|018-986 5313|13500|Nurul Suhaila binti Ismail",
    "E-032|U-0226|Puspa|a/p Rajoo|Puspa a/p Rajoo|F|790901-09-7756|015-571 7918|12000|",
    "E-033|U-0227|Nurul Marlia|binti Harun|Nurul Marlia binti Harun|F|850210-07-1292|018-433 8796|9000|",
    "E-034|U-0228|Muhammad Amirul|bin Ibrahim|Muhammad Amirul bin Ibrahim|M|940322-07-2049|016-222 4829|9750|",
    "E-035|U-0229|Muhammad Asyraf|bin Omar|Muhammad Asyraf bin Omar|M|690623-14-2813|012-241 8032|14500|Siti Wahida binti Zakaria",
    "E-036|U-0230|Muhammad Luqman|bin Rahman|Muhammad Luqman bin Rahman|M|891114-06-2265|012-332 8843|13250|Insyirah binti Abdullah",
    "E-037|U-0231|Muhammad Shafiq|bin Sulaiman|Muhammad Shafiq bin Sulaiman|M|811011-07-2449|015-832 3612|8000|Nurul Aina binti Hashim",
    "E-038|U-0232|Muhammad Syafiq|bin Aziz|Muhammad Syafiq bin Aziz|M|740519-05-6879|012-741 2480|15500|Nur Liyana binti Hashim",
    "E-039|U-0233|Ahmad Luqman|bin Bakar|Ahmad Luqman bin Bakar|M|850405-14-9737|013-649 7303|16750|Aqilah binti Ali",
    "E-040|U-0234|Sanjay|a/l Nadarajah|Sanjay a/l Nadarajah|M|780616-08-3719|014-775 1088|6500|Anitha a/p Sinnathamby",
    "E-041|U-0235|Siti Salmah|binti Aziz|Siti Salmah binti Aziz|F|760212-08-6938|018-691 8082|8250|",
    "E-042|U-0236|Yong Hao|Lee|Lee Yong Hao|M|890126-06-5519|012-873 7112|4250|",
    "E-043|U-0237|Xin Qi|Liew|Liew Xin Qi|F|941228-07-9156|014-798 5693|6750|",
    "E-044|U-0238|Nur Izzati|binti Yusof|Nur Izzati binti Yusof|F|971212-02-3222|014-907 6879|11250|",
    "E-045|U-0239|Nur Syazwani|binti Hassan|Nur Syazwani binti Hassan|F|920103-05-9726|015-255 8706|10750|",
    "E-046|U-0240|Rashid|bin Rahman|Rashid bin Rahman|M|780116-04-6357|011-939 7019|4750|",
    "E-047|U-0241|Jun Xuan|Ho|Ho Jun Xuan|M|690828-06-1969|010-311 1657|13750|Goh Zi Xuan",
    "E-048|U-0242|Azman|Alang|Azman Alang|M|720905-01-8589|014-652 2025|12000|Harjit Kaur",
    "E-049|U-0243|Ahmad Badrul|bin Latif|Ahmad Badrul bin Latif|M|740302-01-1355|017-728 6499|6000|Nurul Balqis binti Aziz",
    "E-050|U-0244|Kok Hao|Lau|Lau Kok Hao|M|850509-01-9041|016-244 1347|18000|Yap Wen Ting",
    "E-051|U-0245|Hong Ming|Leong|Leong Hong Ming|M|780406-03-3783|012-689 2335|9000|",
    "E-052|U-0246|Mohd Zulkifli|bin Ahmad|Mohd Zulkifli bin Ahmad|M|750204-01-6265|012-347 4003|10250|Nur Aina binti Rahman",
    "E-053|U-0247|Mohd Zaki|bin Bakar|Mohd Zaki bin Bakar|M|810611-08-5507|012-657 9334|8750|",
    "E-054|U-0248|Ahmad Najib|bin Sulaiman|Ahmad Najib bin Sulaiman|M|891216-14-1847|010-399 4032|3750|Siti Rosnah binti Mahmud",
    "E-055|U-0249|Jia Loon|Teoh|Teoh Jia Loon|M|750115-10-7215|016-392 1749|8750|",
    "E-056|U-0250|Jia Ting|Ong|Ong Jia Ting|F|950221-14-5454|013-701 2712|3000|",
    "E-057|U-0251|Hong Fai|Yap|Yap Hong Fai|M|841228-13-6917|016-885 8866|17250|Chua Pei Fen",
    "E-058|U-0252|Ming Jie|Low|Low Ming Jie|M|900127-09-3449|010-453 8666|5750|",
    "E-059|U-0253|Nazrin|bin Salleh|Nazrin bin Salleh|M|800514-14-5655|014-285 6582|17250|Nur Alya binti Daud",
    "E-060|U-0254|Ahmad Hisham|bin Ali|Ahmad Hisham bin Ali|M|911003-07-4597|012-500 6954|8750|",
    "F-001|U-0255|Wilfred|Madius|Wilfred Madius|M|870827-14-8545|017-617 2839|9500|",
    "F-002|U-0256|Nurul Damia|binti Sulaiman|Nurul Damia binti Sulaiman|F|920727-14-3248|015-481 5906|6000|",
    "F-003|U-0257|Suresh|a/l Raman|Suresh a/l Raman|M|830418-09-3293|015-344 4299|13000|Tamilselvi a/p Pillai",
    "F-004|U-0258|Seng Siang|Leong|Leong Seng Siang|M|820725-02-7663|013-610 4594|14500|Lee Zi Qi",
    "F-005|U-0259|Saravanan|a/l Muthu|Saravanan a/l Muthu|M|700128-10-9617|014-407 3468|17000|Revathi a/p Krishnan",
    "F-006|U-0260|Ahmad Hanif|bin Rahman|Ahmad Hanif bin Rahman|M|711223-03-5343|015-912 3983|8000|Aina binti Osman",
    "F-007|U-0261|Seng Wen|Lim|Lim Seng Wen|M|961121-03-2191|015-999 1385|7750|",
    "F-008|U-0262|Azura|binti Ali|Azura binti Ali|F|900406-02-7780|012-318 6148|3000|",
    "F-009|U-0263|Jeeva|a/l Velu|Jeeva a/l Velu|M|760120-07-9023|017-588 6275|6500|Divya a/p Ramasamy",
    "F-010|U-0264|Nur Amira|binti Aziz|Nur Amira binti Aziz|F|980925-01-4126|015-502 9925|7000|",
    "F-011|U-0265|Jun Siang|Wong|Wong Jun Siang|M|880709-10-5121|017-447 1813|4750|",
    "F-012|U-0266|Mohd Johari|bin Zakaria|Mohd Johari bin Zakaria|M|860905-10-7123|019-811 1351|5250|Nur Shahira binti Yusof",
    "F-013|U-0267|Karthik|a/l Krishnan|Karthik a/l Krishnan|M|741207-10-6541|016-516 7240|16000|Puspa a/p Nadarajah",
    "F-014|U-0268|Gerald|Pereira|Gerald Pereira|M|891106-12-3461|016-985 6446|4000|",
    "F-015|U-0269|Mohd Yusri|bin Omar|Mohd Yusri bin Omar|M|790228-06-4107|013-862 1775|10000|",
    "G1-001|U-0270|Muhammad Farhan|bin Osman|Muhammad Farhan bin Osman|M|890807-11-1153|018-432 1875|9000|Nur Maisarah binti Yusof",
    "G1-002|U-0271|Nur Salmah|binti Ibrahim|Nur Salmah binti Ibrahim|F|780727-05-8036|012-719 9247|12000|",
    "G1-003|U-0272|Mohd Najib|bin Aziz|Mohd Najib bin Aziz|M|720207-10-8723|013-862 9888|15750|Siti Farhana binti Ahmad",
    "G1-004|U-0273|Muhammad Zulkifli|bin Rahman|Muhammad Zulkifli bin Rahman|M|881110-05-4537|017-607 7997|7500|",
    "G1-005|U-0274|Francis|Tangau|Francis Tangau|M|830323-06-8741|018-210 5237|6500|",
    "G1-006|U-0275|Hafiz|bin Salleh|Hafiz bin Salleh|M|691117-07-8353|018-436 1876|9750|Azura binti Kassim",
    "G1-007|U-0276|Amirul|bin Ismail|Amirul bin Ismail|M|750108-10-2839|010-680 5331|6000|Nurul Rosnah binti Kassim",
    "G1-008|U-0277|Muhammad Badrul|bin Ahmad|Muhammad Badrul bin Ahmad|M|720717-10-6843|011-266 8220|11750|Nur Hanis binti Jaafar",
    "G1-009|U-0278|Sharon|Lajim|Sharon Lajim|F|870217-09-9072|012-286 8148|9750|",
    "G1-010|U-0279|Sofea|binti Ahmad|Sofea binti Ahmad|F|830703-10-4526|011-774 8950|7000|",
    "G1-011|U-0280|Mohd Khairul|bin Jaafar|Mohd Khairul bin Jaafar|M|750407-06-4447|018-261 3200|11000|Nurul Suhaila binti Razak",
    "G1-012|U-0281|Ahmad Akmal|bin Ahmad|Ahmad Akmal bin Ahmad|M|860727-10-2567|013-542 6796|13750|Wahida binti Ibrahim",
    "G1-013|U-0282|Mohd Zarul|bin Ahmad|Mohd Zarul bin Ahmad|M|900302-14-5377|014-938 1940|13000|Siti Nabila binti Latif",
    "G1-014|U-0283|Indira|a/p Rajoo|Indira a/p Rajoo|F|890302-14-5692|010-540 6570|4250|",
    "G1-015|U-0284|Alya|binti Mahmud|Alya binti Mahmud|F|921006-01-6134|010-835 5235|5750|",
    "G1-016|U-0285|Rosalind|anak Jugah|Rosalind anak Jugah|F|880709-10-8870|019-560 6243|9750|",
    "G1-017|U-0286|Muhammad Johari|bin Aziz|Muhammad Johari bin Aziz|M|840704-14-4029|016-531 1280|7500|Siti Izzati binti Daud",
    "G1-018|U-0287|Thinesh|a/l Maniam|Thinesh a/l Maniam|M|921222-10-2623|010-266 7093|7000|",
    "G1-019|U-0288|Yong Kit|Lau|Lau Yong Kit|M|840901-10-1709|019-923 5796|13250|Leong Xin Xuan",
    "G1-020|U-0289|Yong Yang|Low|Low Yong Yang|M|720802-10-6381|015-629 6145|7500|Leong Jia Min",
    "G1-021|U-0290|Hui Ling|Chong|Chong Hui Ling|F|761220-10-1526|018-981 9398|4500|",
    "G1-022|U-0291|Nizam|bin Kassim|Nizam bin Kassim|M|901227-02-1609|017-784 3363|5000|Balqis binti Ibrahim",
    "G1-023|U-0292|Ahmad Haikal|bin Mahmud|Ahmad Haikal bin Mahmud|M|840222-08-7507|011-855 9152|9250|Siti Rahimah binti Latif",
    "G1-024|U-0293|Siti Balqis|binti Hamid|Siti Balqis binti Hamid|F|880321-10-4520|013-682 4039|3750|",
    "G1-025|U-0294|Yusri|bin Aziz|Yusri bin Aziz|M|750314-02-7093|017-920 3912|8000|",
    "G2-001|U-0295|Vasanthi|a/p Arumugam|Vasanthi a/p Arumugam|F|791013-11-8594|018-437 7840|6000|",
    "G2-002|U-0296|Clarence|Lajim|Clarence Lajim|M|970208-06-5567|012-383 7181|9000|",
    "G2-003|U-0297|Vikram|a/l Ramasamy|Vikram a/l Ramasamy|M|730219-02-8621|013-662 7210|10500|Puspa a/p Sinnathamby",
    "G2-004|U-0298|Muhammad Ikhwan|bin Osman|Muhammad Ikhwan bin Osman|M|820808-11-6661|015-678 8290|17250|Nurul Balqis binti Harun",
    "G2-005|U-0299|Ahmad Roslan|bin Osman|Ahmad Roslan bin Osman|M|740504-14-8919|018-327 9202|15250|Husna binti Omar",
    "G2-006|U-0300|Mohd Azmi|bin Mahmud|Mohd Azmi bin Mahmud|M|950825-05-3669|015-648 6306|9750|",
    "G2-007|U-0301|Najib|bin Sulaiman|Najib bin Sulaiman|M|781204-13-9019|012-680 2942|4250|",
    "G2-008|U-0302|Mohd Shafiq|bin Ahmad|Mohd Shafiq bin Ahmad|M|690920-04-8153|012-424 8111|9000|Izzati binti Hamid",
    "G2-009|U-0303|Marlia|binti Jaafar|Marlia binti Jaafar|F|860422-05-7606|012-506 5190|8000|",
    "G2-010|U-0304|Chee Ming|Kok|Kok Chee Ming|M|781217-13-1105|011-749 2500|5750|",
    "G2-011|U-0305|Muhammad Hafiz|bin Ali|Muhammad Hafiz bin Ali|M|820216-10-7125|018-849 1717|14250|Damia binti Musa",
    "G2-012|U-0306|Melissa|De Souza|Melissa De Souza|F|800612-07-5008|016-395 6446|8250|",
    "G2-013|U-0307|Li Ying|Chong|Chong Li Ying|F|800625-06-6472|013-751 3295|6750|",
    "G2-014|U-0308|Muhammad Danial|bin Razak|Muhammad Danial bin Razak|M|680510-10-5881|015-552 7429|4750|Nurul Haslinda binti Musa",
    "G2-015|U-0309|Nurul Aisyah|binti Hamid|Nurul Aisyah binti Hamid|F|901004-08-1804|017-887 3493|6250|",
    "G2-016|U-0310|Li Min|Ho|Ho Li Min|F|780822-02-9986|014-787 3731|3250|",
    "G2-017|U-0311|Jia Xuan|Yap|Yap Jia Xuan|F|830410-09-7542|019-774 9678|9250|",
    "G2-018|U-0312|Hari|a/l Raman|Hari a/l Raman|M|830908-12-7115|017-743 7973|16500|Sharmila a/p Rajoo",
    "G2-019|U-0313|Siti Hanis|binti Ismail|Siti Hanis binti Ismail|F|970610-14-8058|016-622 2531|6250|",
    "G2-020|U-0314|Aiman|bin Jaafar|Aiman bin Jaafar|M|890813-04-4341|016-579 7953|6750|",
    "G2-021|U-0315|Benedict|Sipaun|Benedict Sipaun|M|821023-06-9427|014-486 2454|8500|Rina Alang",
    "G2-022|U-0316|Mohd Firdaus|bin Latif|Mohd Firdaus bin Latif|M|830725-10-6747|012-860 4828|5750|",
    "G2-023|U-0317|Rekha|a/p Kandasamy|Rekha a/p Kandasamy|F|930210-10-3946|016-894 1967|6250|",
    "G2-024|U-0318|Kavin|a/l Velu|Kavin a/l Velu|M|840823-04-2341|011-508 9203|12250|Meena a/p Nadarajah",
    "G2-025|U-0319|Muhammad Adlan|bin Daud|Muhammad Adlan bin Daud|M|761108-04-3443|015-708 6922|5000|Nurul Izzati binti Ismail",
    "H-002|U-0320|Siti Nabila|binti Ismail|Siti Nabila binti Ismail|F|930920-10-9594|016-534 1923|10250|",
    "H-003|U-0321|Ming Keong|Goh|Goh Ming Keong|M|810112-10-6283|014-845 1528|6500|Lee Pei Wen",
    "H-004|U-0322|Ming Yang|Goh|Goh Ming Yang|M|720516-07-2783|019-314 7969|16000|Foo Ai Ling",
    "H-005|U-0323|Mohd Nizam|bin Hamid|Mohd Nizam bin Hamid|M|690613-14-5455|018-878 4631|14750|Nur Rosnah binti Hamid",
    "H-006|U-0324|Ahmad Adlan|bin Omar|Ahmad Adlan bin Omar|M|840416-10-8579|017-658 3962|12750|Nur Atiqah binti Mahmud",
    "H-007|U-0325|Ahmad Farhan|bin Ali|Ahmad Farhan bin Ali|M|901208-03-2719|014-246 4603|15500|Fazira binti Rahman",
    "H-008|U-0326|Adlan|bin Yusof|Adlan bin Yusof|M|890814-14-1539|010-827 2851|13250|Nurul Zulaikha binti Ismail",
    "H-009|U-0327|Muhammad Zaki|bin Osman|Muhammad Zaki bin Osman|M|870320-11-2477|016-862 2300|11250|Nur Zarina binti Hassan",
    "H-010|U-0328|Muhammad Firdaus|bin Kassim|Muhammad Firdaus bin Kassim|M|930502-04-2033|016-719 2020|11500|",
    "H-011|U-0329|Ahmad Hakim|bin Razak|Ahmad Hakim bin Razak|M|841126-07-7733|010-308 8483|3750|",
    "H-012|U-0330|Priya|a/p Perumal|Priya a/p Perumal|F|860901-13-9198|018-743 1158|6750|",
    "H-013|U-0331|Fikri|bin Latif|Fikri bin Latif|M|750816-10-1341|018-521 4866|11750|Nurul Insyirah binti Salleh",
    "H-014|U-0332|Ming Siang|Sim|Sim Ming Siang|M|810824-14-8825|014-683 1658|13000|Goh Wen Ying",
    "H-015|U-0333|Muhammad Azlan|bin Hamid|Muhammad Azlan bin Hamid|M|891220-11-9025|017-506 2717|7000|",
    "H-016|U-0334|Jian Ming|Lee|Lee Jian Ming|M|810221-10-4571|011-286 9775|10750|",
    "H-017|U-0335|Ahmad Fikri|bin Ali|Ahmad Fikri bin Ali|M|760521-14-7353|019-805 5850|15000|Siti Sofea binti Yusof",
    "H-018|U-0336|Arjun|a/l Kandasamy|Arjun a/l Kandasamy|M|820801-14-3995|014-596 5836|10750|"
  ];
  function demoOwnerRows() {
    return DEMO_OWNERS.map(function (line) {
      var f = line.split("|");
      return { unit: f[0], buyerID: f[1], fname: f[2], lname: f[3], full: f[4], gender: f[5] === "F" ? "Female" : "Male",
        ic: f[6], phone: f[7], salary: Number(f[8]), joint: f[9] || "", email: f[2].toLowerCase().replace(/[^a-z]/g, "") + "@email.com" };
    });
  }
  /** Add the demo owners (buyer account + owner register) to a database. Skips units, IDs or emails already in use. */
  function addDemoOwners(db) {
    db.UNIT_OWNERS = db.UNIT_OWNERS || {};
    var emails = {}, ids = {}, max = 0;
    (db.BUYER || []).forEach(function (b) {
      emails[String(b.buyerEmail || "").toLowerCase()] = 1; ids[b.buyerID] = 1;
      var n = parseInt(String(b.buyerID).replace("U-", ""), 10); if (n > max) max = n;
    });
    (db.ADMIN || []).forEach(function (a) { emails[String(a.adminEmail || "").toLowerCase()] = 1; });
    (db.DESIGNER || []).forEach(function (d) { emails[String(d.designerEmail || "").toLowerCase()] = 1; });
    var prefix = {};
    (db.PROPERTIES || []).forEach(function (p) { prefix[p.unit_prefix] = p; });
    var added = 0;
    demoOwnerRows().forEach(function (o) {
      if (db.UNIT_OWNERS[o.unit]) return;
      if (emails[o.email]) {   // someone already signed up with this email: add a number (aina2@email.com)
        var base = o.email.split("@")[0], k = 2;
        while (emails[base + k + "@email.com"]) k++;
        o.email = base + k + "@email.com";
      }
      var id = o.buyerID;
      if (ids[id]) { max += 1; id = "U-" + String(max).padStart(4, "0"); }   // ID taken by someone who signed up
      var p = prefix[o.unit.charAt(0)], no = Number(o.unit.split("-")[1]);
      db.BUYER.push({ buyerID: id, buyerFName: o.fname, buyerLName: o.lname, buyerICNumber: o.ic, buyerGender: o.gender,
        buyerPhoneNumber: o.phone, buyerAddress: p ? "No. " + no + ", " + p.propertyName + ", " + p.propertyLocation : "",
        buyerEmail: o.email, buyerPassword: "", buyerSalary: o.salary, uiPhoto: "" });
      db.UNIT_OWNERS[o.unit] = { ownerName: o.full, jointOwnerName: o.joint, ownerEmail: o.email, purchaseYear: 2026, buyerID: id };
      emails[o.email] = 1; ids[id] = 1;
      var n = parseInt(id.replace("U-", ""), 10); if (n > max) max = n;
      added++;
    });
    return added;
  }
  addDemoOwners(SEED);

  /* Staff profile photos (data version 23): files in assets/staff profile pics/. A photo uploaded later replaces it. */
  var STAFF_PHOTOS = {
    AD001: "assets/staff profile pics/amier.zhafran.jpeg",
    AD002: "assets/staff profile pics/afiq.hirzi.jpeg",
    AD003: "assets/staff profile pics/muhd.hilmi.jpeg",
    AD004: "assets/staff profile pics/adam.qusyairy.jpeg",
    AD005: "assets/staff profile pics/liz.jpg",
    AD006: "assets/staff profile pics/adib.iman.jpeg",
    AD007: "assets/staff profile pics/haiqal.iqram.jpeg",
    DS001: "assets/staff profile pics/ammar.irfan.jpeg",
    DS002: "assets/staff profile pics/wan.iskandar.jpeg",
    DS003: "assets/staff profile pics/danielle.marsh.jpg"
  };
  SEED.ADMIN.concat(SEED.DESIGNER).forEach(function (x) { var id = x.adminID || x.designerID; if (!x.uiPhoto && STAFF_PHOTOS[id]) x.uiPhoto = STAFF_PHOTOS[id]; });

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  var memoryCopy = null; // used when browser storage is blocked

  /* ------------------------------------------------------------------
     SERVER STORAGE (PHP + MySQL in XAMPP)
     Opened through http://localhost/urhome/ the data is loaded from and saved to
     api/state.php (MySQL database "urhome_urfuture"). Opened as a plain file
     (file://) it falls back to the browser's localStorage like before.
     ------------------------------------------------------------------ */
  var API_ROOT = (function () {
    var src = (document.currentScript && document.currentScript.src) || "";
    if (!src) { var all = document.getElementsByTagName("script"); for (var i = all.length - 1; i >= 0; i--) if (/assets\/js\/mock-data\.js/.test(all[i].src)) { src = all[i].src; break; } }
    return src.replace(/assets\/js\/mock-data\.js.*$/, "");
  })();
  var SERVER = /^https?:$/.test(window.location.protocol) && !!API_ROOT;
  var CACHE_MS = 1500;          // reuse the loaded data for this long (many reads per page)
  var cacheRaw = null, cacheAt = 0, serverRev = 0, warned = false;

  function request(method, url, body) {
    var x = new XMLHttpRequest();
    x.open(method, API_ROOT + url, false);   // synchronous: the pages read the data straight away
    if (body !== undefined) x.setRequestHeader("Content-Type", "application/json");
    try { x.send(body === undefined ? null : JSON.stringify(body)); } catch (e) { return { status: 0, data: null }; }
    var data = null;
    try { data = JSON.parse(x.responseText); } catch (e) { /* not JSON */ }
    return { status: x.status, data: data };
  }

  function serverProblem(r) {
    if (warned) return;
    warned = true;
    var notInstalled = r && r.data && r.data.error === "not_installed";
    var text = notInstalled ? "The UrHome database is not set up yet. Open install.php to create it." :
      "Cannot reach the UrHome database. Check that Apache and MySQL are running in XAMPP.";
    try { console.error("[UrHome] " + text, r); } catch (e) { }
    var show = function () {
      if (document.getElementById("urhDbProblem")) return;
      var bar = document.createElement("div");
      bar.id = "urhDbProblem";
      bar.setAttribute("role", "alert");
      bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#9b1c1c;color:#fff;padding:10px 16px;font:600 14px/1.4 Arial,sans-serif;text-align:center";
      bar.innerHTML = text + (notInstalled ? ' <a href="' + API_ROOT + 'install.php" style="color:#ffd98a">Set up now</a>' : "");
      document.body.appendChild(bar);
    };
    if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
  }

  /** Apply edits made in phpMyAdmin (sent by the server as "changes") to the app data. */
  function applyChanges(db, changes) {
    var PW = { adminPassword: 1, designerPassword: 1, buyerPassword: 1 };
    var fit = function (v, old) {
      if (Array.isArray(old) && typeof v === "string") return v === "" ? [] : v.split("|");
      if (typeof old === "boolean") return !!Number(v);
      if (v === null && typeof old === "string") return "";
      return v;
    };
    Object.keys(changes).forEach(function (table) {
      var c = changes[table], key = c.key;
      if (table === "SETTINGS") {
        db.SETTINGS = db.SETTINGS || {};
        (c.updated || []).forEach(function (u) { if (u.values.settingValue !== undefined) db.SETTINGS[u.id] = isNaN(Number(u.values.settingValue)) ? u.values.settingValue : Number(u.values.settingValue); });
        (c.inserted || []).forEach(function (r) { db.SETTINGS[r.settingKey] = isNaN(Number(r.settingValue)) ? r.settingValue : Number(r.settingValue); });
        (c.deleted || []).forEach(function (id) { delete db.SETTINGS[id]; });
        return;
      }
      var list = db[table] = db[table] || [];
      (c.updated || []).forEach(function (u) {
        var row = list.find(function (r) { return String(r[key]) === u.id; });
        if (!row) return;
        Object.keys(u.values).forEach(function (col) { if (!PW[col]) row[col] = fit(u.values[col], row[col]); });
      });
      (c.inserted || []).forEach(function (r) {
        if (list.some(function (x) { return String(x[key]) === String(r[key]); })) return;
        var row = {};
        Object.keys(r).forEach(function (col) { if (!PW[col]) row[col] = r[col] === null ? "" : r[col]; });
        list.push(row);
      });
      if ((c.deleted || []).length) db[table] = list.filter(function (r) { return c.deleted.indexOf(String(r[key])) === -1; });
    });
  }

  function loadSchema() {
    if (window.URH_SCHEMA) return true;
    try {
      var x = new XMLHttpRequest();
      x.open("GET", API_ROOT + "assets/js/schema-def.js", false);
      x.send(null);
      if (x.status === 200) (0, eval)(x.responseText);
    } catch (e) { /* tables are skipped this time */ }
    return !!window.URH_SCHEMA;
  }

  /** Rows for every MySQL table, made from the app data (same rules as the SQL script). */
  function tableRows(db) {
    if (!loadSchema()) return null;
    var out = {}, S = window.URH_SCHEMA;
    S.TABLES.concat(S.EXTENSIONS || []).forEach(function (t) {
      var src = t.store ? (db[t.store] || []) : (typeof t.rows === "function" ? t.rows(db) : []);
      out[t.name] = src.map(function (r) {
        var row = {};
        t.columns.forEach(function (c) {
          var v = r[c.name];
          if (v === undefined) v = null;
          if (Array.isArray(v)) v = v.join("|");
          else if (v && typeof v === "object") v = JSON.stringify(v);
          row[c.name] = v;
        });
        return row;
      });
    });
    return out;
  }

  function readStore() {
    if (SERVER) {
      if (cacheRaw !== null && Date.now() - cacheAt < CACHE_MS) return JSON.parse(cacheRaw);
      var r = request("GET", "api/state.php");
      if (r.status === 200 && r.data && r.data.ok) {
        serverRev = r.data.rev;
        var db = r.data.state;
        if (db && r.data.changes) {   // edited in phpMyAdmin: take the change and save it back
          applyChanges(db, r.data.changes);
          writeStore(db);
          return JSON.parse(cacheRaw);
        }
        cacheRaw = db ? JSON.stringify(db) : null;
        cacheAt = Date.now();
        return db;
      }
      serverProblem(r);
      return cacheRaw !== null ? JSON.parse(cacheRaw) : memoryCopy;
    }
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return memoryCopy;
    }
  }

  function writeStore(db) {
    memoryCopy = db;
    if (SERVER) {
      cacheRaw = JSON.stringify(db);   // nested reads while the table rows are made see this data
      cacheAt = Date.now();
      var tables = null;
      try { tables = tableRows(JSON.parse(cacheRaw)); } catch (e) { try { console.warn("[UrHome] table rows", e); } catch (e2) { } }
      var r = request("POST", "api/state.php", { state: db, tables: tables });
      if (r.status === 200 && r.data && r.data.ok) {
        serverRev = r.data.rev;
        cacheRaw = JSON.stringify(r.data.state);   // passwords are kept on the server only
        cacheAt = Date.now();
        if (r.data.tablesError) try { console.warn("[UrHome] Saved, but the MySQL tables were not updated:", r.data.tablesError); } catch (e) { }
      } else {
        serverProblem(r);
      }
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) { /* storage unavailable: keep in memory for this page */ }
  }

  /* Another tab, another browser or phpMyAdmin changed the data: reload it and tell the page
     (fires the same "storage" event the pages already listen to). */
  if (SERVER) {
    setInterval(function () {
      if (document.hidden) return;
      var x = new XMLHttpRequest();
      x.open("GET", API_ROOT + "api/state.php?rev=1", true);
      x.onload = function () {
        var d = null;
        try { d = JSON.parse(x.responseText); } catch (e) { return; }
        if (!d || !d.ok || (d.rev === serverRev && !d.dirty)) return;
        cacheRaw = null;
        readStore();
        try { window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY })); } catch (e) { }
      };
      x.send(null);
    }, 5000);
  }

  /** Login and password checks with PHP (password_verify). Without the server: plain compare. */
  var ROLE_TABLE = { admin: ["ADMIN", "adminID", "adminPassword"], designer: ["DESIGNER", "designerID", "designerPassword"], buyer: ["BUYER", "buyerID", "buyerPassword"] };
  window.URH_API = {
    server: SERVER,
    root: API_ROOT,
    /** Check the password and start the PHP session. */
    login: function (role, id, password) {
      if (!SERVER) return localCheck(role, id, password);
      var r = request("POST", "api/auth.php", { action: "login", role: role, id: id, password: password });
      return !!(r.data && r.data.ok);
    },
    /** Check a password without logging in (Change Password, booking form). */
    verify: function (role, id, password) {
      if (!SERVER) return localCheck(role, id, password);
      var r = request("POST", "api/auth.php", { action: "verify", role: role, id: id, password: password });
      return !!(r.data && r.data.ok);
    },
    logout: function () {
      if (SERVER) request("POST", "api/auth.php", { action: "logout" });
    },
    /** True when the email already belongs to a buyer, admin or designer (same address, any capitals). */
    emailTaken: function (email) {
      var e = String(email || "").trim().toLowerCase();
      if (!e) return false;
      var db = readStore() || SEED;
      var local = [["BUYER", "buyerEmail"], ["ADMIN", "adminEmail"], ["DESIGNER", "designerEmail"]].some(function (t) {
        return (db[t[0]] || []).some(function (r) { return String(r[t[1]] || "").trim().toLowerCase() === e; });
      });
      if (local || !SERVER) return local;
      var r = request("POST", "api/auth.php", { action: "email_taken", email: e });
      return !!(r.data && r.data.taken);
    }
  };
  function localCheck(role, id, password) {
    var t = ROLE_TABLE[role], db = readStore() || SEED;
    var acc = t && (db[t[0]] || []).find(function (a) { return a[t[1]] === id; });
    return !!acc && acc[t[2]] === password;
  }

  /* Proof-of-ownership documents. Every owner shares one plain SAMPLE set (no real names, stamped):
     the joint set (husband & wife) when the register has a joint owner, otherwise the single set.
     No unit number or property name is printed, so the same files fit every unit. */
  var OWNERSHIP_DOC_TYPES = [
    { docType: "spa", label: "Sale & Purchase Agreement (SPA)", prefix: "SPA", file: "sale-and-purchase-agreement" },
    { docType: "vp", label: "Vacant Possession & Key Handover letter", prefix: "VP", file: "vacant-possession-letter" },
    { docType: "title", label: "Land Title (Geran) ownership record", prefix: "GRN", file: "land-title" }
  ];
  function ownershipDocsFor(unitID, r) {
    if (!r) return [];
    if (Array.isArray(r.documents) && r.documents.length) return r.documents;
    var set = r.jointOwnerName ? "joint" : "single", year = r.purchaseYear || 2026;
    return OWNERSHIP_DOC_TYPES.map(function (t) {
      return { docType: t.docType, label: t.label, ref: t.prefix + "-URH-" + year, date: null, year: year,
        file: "assets/demo-docs/ownership/sample-" + set + "-" + t.file + ".pdf" };
    });
  }

  var DATA_VERSION = 23;

  /** True when every unit type has its own unit count (e.g. Orchid Park Type A / A1). */
  function hasTypeUnits(p) {
    var o = p.propertyPriceOptions || [];
    return p.propertyPriceBasis === "type" && o.length > 0 && o.every(function (x) { return x.units !== undefined && x.units !== null && x.units !== ""; });
  }

  /** Recalculate unit totals for per-type pricing, and Available / Sold Out. */
  function syncUnits(p) {
    if (hasTypeUnits(p)) {
      var total = 0, left = 0;
      p.propertyPriceOptions.forEach(function (o) {
        o.units = Math.max(0, Number(o.units || 0));
        o.sold = Math.min(o.units, Math.max(0, Number(o.sold || 0)));
        total += o.units;
        left += o.units - o.sold;
      });
      p.propertyTotalLots = total;
      p.propertyAvailableLots = left;
    }
    p.propertyStatus = Number(p.propertyAvailableLots || 0) > 0 ? "Available" : "Sold Out";
    return p;
  }

  /* ------------------------------------------------------------------
     UNITS (data version 12): every unit of every property has its own ID.
     Prefix per property (Anggerik A, Angsana B, Dahlia C, Mawar D, Melati E,
     Melur F, Orchid G, Seroja H). Unit types get their own pool:
       letters style (Angsana): BA-001, BB-001, BB1-001 ... BF-001
       numbers style (Mawar, Orchid): D1-001 / D2-001, G1-001 / G2-001
     Units sold in 2026 are "Sold" with no booking; a confirmed
     booking holds one unit (Sold + bookingID). Customized banglo designs
     (own land) have no unit.
     ------------------------------------------------------------------ */
  function pad3(n) { return ("00" + n).slice(-3); }
  /** Even split of a total over n parts (first parts get the extra 1). */
  function splitEven(total, n) {
    var out = [], base = Math.floor(total / n), extra = total - base * n;
    for (var i = 0; i < n; i++) out.push(base + (i < extra ? 1 : 0));
    return out;
  }
  /** Pools of a property: [{ code, type, total, available }] */
  function unitPools(p) {
    var px = p.unit_prefix || "X";
    if (hasTypeUnits(p)) {
      return p.propertyPriceOptions.map(function (o, i) {
        var code = p.unit_code_style === "letters" ? px + String(o.label).replace(/^type\s*/i, "").replace(/[^A-Za-z0-9]/g, "").toUpperCase() : px + (i + 1);
        var units = Math.max(0, Number(o.units || 0));
        return { code: code, type: o.label, total: units, available: Math.max(0, units - Number(o.sold || 0)) };
      });
    }
    var lots = p.propertyLotSizeOption || [];
    return [{ code: px, type: lots.length === 1 ? lots[0] : "", total: Math.max(0, Number(p.propertyTotalLots || 0)), available: Math.max(0, Number(p.propertyAvailableLots || 0)) }];
  }
  function poolFor(p, lot) {
    var pools = unitPools(p);
    return pools.find(function (x) { return x.type === lot; }) || pools[0];
  }
  /**
   * Keep db.UNIT in step with the property counts. Units held by confirmed bookings keep their
   * number; the lowest other numbers are the units sold in 2026; the rest are Available.
   * Returns true when something changed.
   */
  function syncUnitTable(db) {
    if (!db.UNIT) db.UNIT = [];
    var before = JSON.stringify(db.UNIT), used = {}, out = [];
    db.PROPERTIES.forEach(function (p) { if (p.unit_prefix) used[p.unit_prefix] = true; });
    db.PROPERTIES.forEach(function (p) {   // a new property gets the next free letter
      if (p.unit_prefix) return;
      for (var c = 65; c <= 90; c++) { var L = String.fromCharCode(c); if (!used[L]) { p.unit_prefix = L; used[L] = true; break; } }
      if (!p.unit_code_style) p.unit_code_style = "numbers";
    });
    var confirmed = {}, reg = db.UNIT_OWNERS || {};
    (db.BOOKINGS || []).forEach(function (b) { if (b.bookingStatus === "Confirmed") confirmed[b.bookingID] = b; });
    var buyerOf = function (id) { return (db.BUYER || []).find(function (x) { return x.buyerID === id; }) || null; };
    db.PROPERTIES.forEach(function (p) {
      unitPools(p).forEach(function (pool) {
        var held = db.UNIT.filter(function (u) {
          var b = u.bookingID && confirmed[u.bookingID];
          return u.propertyID === p.propertyID && u.unitID.indexOf(pool.code + "-") === 0 && b && b.propertyID === p.propertyID;
        });
        var heldNo = {};
        held.forEach(function (u) { heldNo[u.unitNo] = u; });
        var owned = Math.max(0, pool.total - pool.available - held.length), n = Math.max(pool.total, held.reduce(function (m, u) { return Math.max(m, u.unitNo); }, 0));
        var price = (window.URH_DB && window.URH_DB.priceFor) ? window.URH_DB.priceFor(p, pool.type).price : Number(p.propertyPrice || 0);
        for (var i = 1; i <= n; i++) {
          var h = heldNo[i];
          var status = h ? "Sold" : (owned > 0 ? (owned--, "Sold") : "Available");
          var uid = pool.code + "-" + pad3(i), own = { ownerName: null, jointOwnerName: null, ownerEmail: null, purchaseYear: null, ownerBuyerID: null };
          if (h) {   // bought through UrHome: the buyer of the confirmed booking
            var bk = confirmed[h.bookingID], by = buyerOf(bk.buyerID);
            own = { ownerName: by ? ((by.buyerFName || "") + " " + (by.buyerLName || "")).trim() || by.buyerEmail : bk.buyerID, jointOwnerName: null,
              ownerEmail: by ? by.buyerEmail || null : null, purchaseYear: Number(String(bk.approved_at || bk.bookingDate || "").slice(0, 4)) || null, ownerBuyerID: bk.buyerID };
          } else if (status === "Sold" && reg[uid]) {   // sold in 2026: from the owner register
            own = { ownerName: reg[uid].ownerName || null, jointOwnerName: reg[uid].jointOwnerName || null, ownerEmail: reg[uid].ownerEmail || null, purchaseYear: Number(reg[uid].purchaseYear) || null,
              ownerBuyerID: reg[uid].buyerID && buyerOf(reg[uid].buyerID) ? reg[uid].buyerID : null };   // linked buyer account, if it still exists
          }
          out.push({ unitID: uid, propertyID: p.propertyID, unitType: pool.type || "Standard", unitNo: i,
            unitStatus: status, bookingID: h ? h.bookingID : null, unitPrice: Number(price || 0),
            ownerName: own.ownerName, jointOwnerName: own.jointOwnerName, ownerEmail: own.ownerEmail, purchaseYear: own.purchaseYear, ownerBuyerID: own.ownerBuyerID });
        }
      });
    });
    db.UNIT = out;
    return JSON.stringify(out) !== before;
  }


  /* ------------------------------------------------------------------
     Booking applicant details + documents (data version 4)
     ------------------------------------------------------------------ */
  var APPLICANT_DEFAULTS = {
    marital_status: "Single", is_joint_spouse: 0, spouse_name: "", spouse_ic: "", spouse_phone: "",
    spouse_income: 0, ownership_split: "100% Primary Buyer", payment_method: "Cash",
    preferred_bank: "", loan_tenure: 0, admin_remarks: ""
  };
  var APPLICANT_FIELDS = Object.keys(APPLICANT_DEFAULTS);

  var DOC_TYPES = [
    { key: "mykad",    label: "Primary Buyer MyKad (Front & Back)",               hint: "Both sides of your MyKad, in one PDF or image." },
    { key: "income",   label: "Primary Buyer 3 Months' Payslips & Bank Statement", hint: "Your last 3 months' payslips and bank statement. One PDF is best." },
    { key: "marriage", label: "Marriage Certificate (Sijil Nikah / Perkahwinan)",  hint: "Needed because your spouse is a joint applicant." },
    { key: "spouse",   label: "Spouse MyKad & 3 Months' Payslips",                 hint: "Both sides of your spouse's MyKad and their last 3 months' payslips." },
    { key: "deposit",  label: "Booking Deposit Receipt",                           hint: "Proof that you have paid the booking deposit." }
  ];

  var BOOKING_OPTIONS = {
    marital: ["Single", "Married", "Divorced / Widowed"],
    splits: ["50% / 50% Equal Share", "70% / 30%", "60% / 40%", "100% Primary Buyer"],
    payment: ["Bank Loan", "Cash"],
    banks: ["Maybank", "CIMB", "Public Bank", "RHB", "Bank Islam", "LPPSA"],
    tenures: [10, 15, 20, 25, 30, 35],
    fileExts: ["pdf", "jpg", "jpeg", "png"],
    fileAccept: ".pdf,.jpg,.jpeg,.png",
    maxFileBytes: 5 * 1024 * 1024
  };

  /** Which documents an application needs, in display order. */
  function requiredDocs(app) {
    app = app || {};
    var married = app.marital_status === "Married";
    var joint = married && Number(app.is_joint_spouse) === 1;
    var loan = app.payment_method === "Bank Loan";
    return DOC_TYPES.filter(function (d) {
      if (d.key === "income") return loan;
      if (d.key === "marriage") return joint;
      if (d.key === "spouse") return joint && loan;
      return true;
    }).map(function (d) { return d.key; });
  }

  function docType(key) {
    return DOC_TYPES.find(function (d) { return d.key === key; }) || { key: key, label: key, hint: "" };
  }

  /** All required documents are uploaded and marked Valid (old bookings without documents count as ready). */
  function docsReady(b) {
    if (!b || !Array.isArray(b.documents) || !b.documents.length) return true;
    return requiredDocs(b).every(function (k) {
      var d = b.documents.find(function (x) { return x.doc_type === k; });
      return d && d.doc_status === "Valid";
    });
  }

  /** Status as the buyer sees it: label + badge class key. */
  function buyerStatus(b) {
    var st = b ? b.bookingStatus : "";
    if (st === "Pending") return { label: "Pending Admin Verification", key: "pending", note: "Our admin team is checking your details and documents." };
    if (st === "Action Required") return { label: "Action Required (Re-upload Needed)", key: "action-required", note: "Some documents need to be uploaded again." };
    if (st === "Approved") return { label: "Approved / Confirmed", key: "approved", note: "Approved. The admin team will confirm it and release your booking slip." };
    if (st === "Confirmed") return { label: "Approved / Confirmed", key: "confirmed", note: "Confirmed. Your booking slip is ready." };
    return { label: st || "-", key: String(st || "").toLowerCase().replace(/[^a-z]+/g, "-"), note: "" };
  }

  /* ------------------------------------------------------------------
     Build timeline, notifications and key collection (data version 8)
     ------------------------------------------------------------------ */
  var SQFT_PER_M2 = 10.7639;
  /** Customized bungalows meet at HQ or on the owner's own lot. */
  var HQ_OFFICE = { name: "UrHome HQ Project Office", address: "UrHome HQ Project Office, Level 3, Wisma UrHome, Jalan Ampang, 50450 Kuala Lumpur", officer: "Project Handover Team" };
  var HANDOVER_STEPS = ["Not Ready", "Ready for Key Collection", "Appointment Scheduled", "Keys Collected"];
  var TIME_SLOTS = ["9:00 am - 10:30 am", "10:30 am - 12:00 pm", "2:00 pm - 3:30 pm", "3:30 pm - 5:00 pm"];
  var HANDOVER_DEFAULTS = {
    handover_status: "Not Ready", handover_location_type: "", handover_venue_name: "", handover_venue_address: "",
    handover_officer: "", key_claim_code: "", key_appointment_date: "", key_time_slot: "",
    key_appointment_confirmed: 0, keys_collected_at: ""
  };

  function isoDate(d) { return d.toISOString().slice(0, 10); }
  function todayIso() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  /** Add whole months to a yyyy-mm-dd date (31 Jan + 1 month = 28/29 Feb). */
  function addMonths(iso, months) {
    var p = String(iso || todayIso()).slice(0, 10).split("-").map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1 + Number(months || 0), 1));
    var last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    d.setUTCDate(Math.min(p[2], last));
    return isoDate(d);
  }
  /**
   * Bungalow build time: 6 months minimum (single storey, up to 1,500 sq ft),
   * +1 month for each 500 sq ft (or part of it) above 1,500, +2 months with a 2nd floor.
   */
  function buildMonths(sqft, floors) {
    var extra = Math.max(0, Number(sqft || 0) - 1500);
    return 6 + Math.ceil(extra / 500) + (Number(floors || 1) >= 2 ? 2 : 0);
  }
  var RATE_DEFAULT = { build_rate_min: 180, build_rate_max: 250 };
  /**
   * What the building price per sq ft pays for (a full build package: materials,
   * labour and the contractor). Shares add up to 100%. Typical split for a landed
   * house in Selangor; the designer confirms the real quote.
   */
  var COST_PACKAGE = [
    { group: "Materials", name: "Foundation & structure", share: 20, icon: "fa-cubes",
      items: "Cement, sand, gravel (aggregate), steel bars (rebar) for the footings, columns, beams and floor slabs, plus timber planks for the concrete moulds (formwork)" },
    { group: "Materials", name: "Walls", share: 12, icon: "fa-border-all",
      items: "Clay bricks, cement mortar to lay them, and plaster (cement + sand) for smooth inside and outside walls" },
    { group: "Materials", name: "Roof", share: 10, icon: "fa-house-chimney",
      items: "Timber or light-steel roof trusses, roof battens, concrete or clay roof tiles, heat insulation and rain gutters" },
    { group: "Materials", name: "Doors & windows", share: 6, icon: "fa-door-open",
      items: "Solid timber main door, flush timber room doors, aluminium window frames with glass, locks and hinges" },
    { group: "Materials", name: "Floors, ceiling & paint", share: 8, icon: "fa-paint-roller",
      items: "Ceramic or porcelain floor tiles, bathroom wall tiles, plasterboard ceiling, and paint for walls and ceiling" },
    { group: "Materials", name: "Plumbing & electrical", share: 6, icon: "fa-plug",
      items: "PVC water and drain pipes, water tank, toilet bowls, basins and taps, electrical wiring, switches, sockets, lights and the DB box" },
    { group: "Labour", name: "Workers (labour)", share: 28, icon: "fa-helmet-safety",
      items: "Builders, bricklayers, carpenters, plasterers, tilers, painters, plumbers and electricians for the whole build" },
    { group: "Contractor & site", name: "Contractor, machines & site", share: 10, icon: "fa-truck-pickup",
      items: "Site supervisor, scaffolding, machines (excavator, concrete mixer), material delivery, site clean-up and insurance" }
  ];
  /**
   * Progress billing for a new home: the Third Schedule of the Housing Development
   * (Control and Licensing) Regulations 1989 (Schedule G landed / Schedule H strata;
   * the same percentages since the 2015 amendment). Stages 2-9 follow construction.
   */
  var PAYMENT_STAGES = [
    { name: "Signing the Sale & Purchase Agreement (SPA)", pct: 10, part: "spa" },
    { name: "Foundation", pct: 10, part: "build" },
    { name: "Structural framework", pct: 15, part: "build" },
    { name: "Walls, door and window frames", pct: 10, part: "build" },
    { name: "Roofing, wiring and plumbing", pct: 10, part: "build" },
    { name: "Internal and external finishes", pct: 10, part: "build" },
    { name: "Sewerage works", pct: 5, part: "build" },
    { name: "Drains", pct: 2.5, part: "build" },
    { name: "Roads", pct: 2.5, part: "build" },
    { name: "Vacant possession (keys), water and electricity ready", pct: 17.5, part: "vp" },
    { name: "Title delivered to you", pct: 2.5, part: "title" },
    { name: "Held by the developer's lawyer (stakeholder) for defects", pct: 5, part: "held" }
  ];
  var BUILD_STAGE_NAMES = ["Not started", "Foundation done", "Structural framework done", "Walls done", "Roofing, wiring & plumbing done",
    "Finishes done", "Sewerage done", "Drains done", "Roads done (ready for handover)"];
  function monthlyInstalment(loan, years, rate) {
    var n = Number(years || 0) * 12, r = Number(rate || 0) / 1200;
    if (!loan || !n) return 0;
    return r === 0 ? loan / n : loan * r / (1 - Math.pow(1 + r, -n));
  }
  /**
   * Rename old account IDs (A001 -> AD001, D001 -> DS001, B001 -> U-0001) everywhere they are used:
   * the account tables, records that point to them, saved preferences, and the browser's login,
   * "View as" preview, pop-up memory and Floorly houses.
   */
  function renameAccountIds(db) {
    var map = { admin: {}, designer: {}, buyer: {} };
    var conv = function (kind, id) {
      var m = String(id || "").match(/^([ADB])(\d+)$/);
      if (!m) return id;
      var n = parseInt(m[2], 10);
      var out = kind === "admin" && m[1] === "A" ? "AD" + ("00" + n).slice(-3)
              : kind === "designer" && m[1] === "D" ? "DS" + ("00" + n).slice(-3)
              : kind === "buyer" && m[1] === "B" ? "U-" + ("000" + n).slice(-4) : id;
      if (out !== id) map[kind][id] = out;
      return out;
    };
    (db.ADMIN || []).forEach(function (a) { a.adminID = conv("admin", a.adminID); });
    (db.DESIGNER || []).forEach(function (d) { d.designerID = conv("designer", d.designerID); });
    (db.BUYER || []).forEach(function (b) { b.buyerID = conv("buyer", b.buyerID); });
    var fix = function (kind, v) { return map[kind][v] || v; };
    (db.PROPERTIES || []).forEach(function (p) { p.adminID = fix("admin", p.adminID); });
    (db.BOOKINGS || []).forEach(function (b) { b.buyerID = fix("buyer", b.buyerID); });
    (db.CUSTOMIZATION || []).forEach(function (c) { c.buyerID = fix("buyer", c.buyerID); if (c.designerID) c.designerID = fix("designer", c.designerID); });
    (db.NOTIFICATION || []).forEach(function (n) { n.buyerID = fix("buyer", n.buyerID); });
    if (db.PREFS) {
      var np = {};
      Object.keys(db.PREFS).forEach(function (k) { var parts = k.split(":"); np[parts[0] + ":" + fix(parts[0], parts.slice(1).join(":"))] = db.PREFS[k]; });
      db.PREFS = np;
    }
    try {   // things the browser keeps outside the database
      var ls = window.localStorage;
      var sess = JSON.parse(ls.getItem("urh_session_v1") || "null");
      if (sess && map[sess.role] && map[sess.role][sess.id]) { sess.id = map[sess.role][sess.id]; ls.setItem("urh_session_v1", JSON.stringify(sess)); }
      var pv = JSON.parse(ls.getItem("urh_preview_v1") || "null");
      if (pv) { if (pv.buyerID) pv.buyerID = fix("buyer", pv.buyerID); if (pv.designerID) pv.designerID = fix("designer", pv.designerID); if (pv.adminID) pv.adminID = fix("admin", pv.adminID); ls.setItem("urh_preview_v1", JSON.stringify(pv)); }
      var pop = JSON.parse(ls.getItem("urh_popped_v1") || "null");
      if (pop) { var np2 = {}; Object.keys(pop).forEach(function (k) { np2[fix("buyer", k)] = pop[k]; }); ls.setItem("urh_popped_v1", JSON.stringify(np2)); }
      var keys = [];
      for (var i = 0; i < ls.length; i++) keys.push(ls.key(i));
      keys.forEach(function (k) {
        var m = k && k.match(/^floorly:project:v2@(buyer|admin|designer):(.+)$/);
        if (m && map[m[1]][m[2]]) { ls.setItem("floorly:project:v2@" + m[1] + ":" + map[m[1]][m[2]], ls.getItem(k)); ls.removeItem(k); }
      });
      var own = String(ls.getItem("floorly:project-owner") || "").split(":");
      if (own.length > 1 && map[own[0]] && map[own[0]][own[1]]) ls.setItem("floorly:project-owner", own[0] + ":" + map[own[0]][own[1]]);
    } catch (e) { /* storage blocked */ }
  }

  /** Payment plan of a booking (kind "booking") or an approved banglo design (kind "design"). */
  /**
   * Remove what the browser keeps for buyers outside the database: their Floorly houses,
   * shown pop-ups and (when asked) a buyer login / "View as Buyer" preview.
   */
  function clearBuyerTraces(endBuyerSession) {
    try {
      var ls = window.localStorage, drop = [];
      for (var i = 0; i < ls.length; i++) {
        var k = ls.key(i);
        if (k && (k.indexOf("floorly:project:v2@buyer:") === 0 || k === "urh_popped_v1")) drop.push(k);
      }
      if (String(ls.getItem("floorly:project-owner") || "").indexOf("buyer:") === 0) drop.push("floorly:project:v2", "floorly:project-owner");
      if (endBuyerSession) {
        var sess = JSON.parse(ls.getItem("urh_session_v1") || "null");
        if (sess && sess.role === "buyer") drop.push("urh_session_v1");
        drop.push("urh_preview_v1");
      }
      drop.forEach(function (k) { ls.removeItem(k); });
    } catch (e) { /* storage blocked */ }
  }

  function paymentPlan(db, rec, kind, opts) {
    opts = opts || {};
    var round = function (v) { return Math.round(v); };
    var plan = { kind: kind, rows: [], started: false, closed: false };
    var handover = rec.handover_status || "Not Ready";
    var vpBilled = handover === "Ready for Key Collection" || handover === "Appointment Scheduled";
    var vpPaid = handover === "Keys Collected";
    var done = 0;
    if (kind === "booking") {
      var p = (db.PROPERTIES || []).find(function (x) { return x.propertyID === rec.propertyID; }) || {};
      plan.price = window.URH_DB.priceFor(p, rec.selectedLotSize).price || Number(p.propertyPrice || 0);
      plan.priceLabel = "Purchase price (incl. SST)";
      plan.cash = /cash/i.test(rec.payment_method || "");
      plan.bank = plan.cash ? "" : (rec.preferred_bank || "your bank");
      plan.tenure = Number(opts.tenure || rec.loan_tenure || 35);
      plan.closed = rec.bookingStatus === "Rejected" || rec.bookingStatus === "Cancelled";
      plan.started = rec.bookingStatus === "Confirmed";
      plan.schedule = /apartment|residence|condo|strata|townhouse/i.test(p.propertyType || "") ? "Schedule H (strata)" : "Schedule G (landed)";
      done = p.propertyStage === "Completed" ? 8 : Math.max(0, Math.min(8, Number(p.construction_progress || 0)));
      plan.buildText = BUILD_STAGE_NAMES[done];
    } else {
      plan.price = round((Number(rec.estimated_cost_min || 0) + Number(rec.estimated_cost_max || rec.estimated_cost_min || 0)) / 2);
      plan.priceLabel = "Building cost (estimate, middle of the range)";
      plan.isEstimate = true;
      plan.cash = false; plan.bank = "your bank";
      plan.tenure = Number(opts.tenure || 30);
      plan.started = rec.status === "Approved";
      plan.schedule = "Building contract (stages like Schedule G)";
      var tl = customTimeline(rec);
      if (plan.started && tl.months) {
        var start = new Date(tl.start + "T00:00:00"), now = new Date();
        var gone = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
        done = Math.max(0, Math.min(8, Math.floor(8 * gone / tl.months)));
      }
      if (vpPaid || vpBilled) done = 8;
      plan.buildText = BUILD_STAGE_NAMES[done];
    }
    plan.rate = Number(opts.rate || 3.85);
    plan.down = round(plan.price * 0.10);
    plan.loan = plan.cash ? 0 : plan.price - plan.down;
    plan.monthly = plan.cash ? 0 : monthlyInstalment(plan.loan, plan.tenure, plan.rate);
    var stages = kind === "booking" ? PAYMENT_STAGES : PAYMENT_STAGES.slice(0, 9).map(function (s, i) {
      return i === 0 ? { name: "Signing the building contract", pct: 10, part: "spa" } : s;
    }).concat([{ name: "Completion: house finished and handed over", pct: 25, part: "vp" }]);
    var b = 0;
    plan.rows = stages.map(function (s, i) {
      var status = "Upcoming";
      if (plan.started) {
        if (s.part === "spa") status = "Paid";
        else if (s.part === "build") { b += 1; status = b < done ? "Paid" : (b === done ? "Billed" : "Upcoming"); }
        else if (s.part === "vp") status = vpPaid ? "Paid" : (vpBilled ? "Billed" : "Upcoming");
        else if (s.part === "held") status = vpPaid ? "Held" : "Upcoming";
      }
      return { no: i + 1, name: s.name, pct: s.pct, amount: round(plan.price * s.pct / 100), status: status,
        payer: s.part === "spa" ? "You" : (plan.cash ? "You" : "Your bank" + (plan.bank && plan.bank !== "your bank" ? " (" + plan.bank + ")" : "")) };
    });
    plan.paid = plan.rows.filter(function (r) { return r.status === "Paid"; }).reduce(function (t, r) { return t + r.amount; }, 0);
    plan.billed = plan.rows.filter(function (r) { return r.status === "Billed"; }).reduce(function (t, r) { return t + r.amount; }, 0);
    return plan;
  }

  /** The package above as RM amounts for one size (min - max). */
  function costBreakdown(sqft, rates) {
    var cr = costRange(sqft, rates);
    var round = function (v) { return Math.round(v / 100) * 100; };
    return COST_PACKAGE.map(function (p) {
      return { group: p.group, name: p.name, share: p.share, icon: p.icon, items: p.items,
        min: round(cr.min * p.share / 100), max: round(cr.max * p.share / 100) };
    });
  }
  /** Building cost range for a size, at the admin's RM per sq ft rates. */
  function costRange(sqft, rates) {
    rates = rates || RATE_DEFAULT;
    var lo = Number(rates.build_rate_min || RATE_DEFAULT.build_rate_min), hi = Number(rates.build_rate_max || lo);
    var round = function (v) { return Math.round(v / 1000) * 1000; };
    return { min: round(Number(sqft || 0) * lo), max: round(Number(sqft || 0) * Math.max(lo, hi)), rateMin: lo, rateMax: Math.max(lo, hi) };
  }
  /** Size, build time and completion date of a customized bungalow. */
  function customTimeline(c) {
    c = c || {};
    var sqft = Number(c.calculated_builtup_sqft || 0);
    var floors = Number(c.floor_count || 1);
    var months = buildMonths(sqft, floors);
    var start = c.approved_at ? String(c.approved_at).slice(0, 10) : "";
    return {
      sqft: sqft, floors: floors, months: months,
      start: start, approved: !!start,
      completion: start ? addMonths(start, months) : "",
      ifApprovedToday: addMonths(todayIso(), months)
    };
  }
  /** Completion estimate for a booking of an existing home. */
  function bookingTimeline(b, p) {
    p = p || {};
    var start = b && b.approved_at ? String(b.approved_at).slice(0, 10) : "";
    if (p.propertyStage === "Completed") return { months: 0, start: start, completion: start, ready: true, text: "Ready now (construction completed)" };
    return { months: null, start: start, completion: "", ready: false, text: "To be announced by the developer (" + (p.propertyName || "this project") + " is still being built)" };
  }
  /** Key claim code, e.g. KEY-URH-2026-0042 (bookings) or KEY-URH-2026-1005 (customized homes). */
  function keyCode(rec) {
    var id = rec.bookingID || rec.customizationID || "";
    var n = parseInt(String(id).replace(/\D/g, ""), 10) || 0;
    if (!rec.bookingID) n += 1000;
    var yr = String(rec.approved_at || rec.uiConfirmedDate || todayIso()).slice(0, 4);
    return "KEY-URH-" + yr + "-" + String(n).padStart(4, "0");
  }

  /* ------------------------------------------------------------------
     Uploaded files (mock): kept in the browser's IndexedDB so files up to
     5 MB fit (localStorage is too small). Later: PHP saves them under
     uploads/bookings/<bookingID>/ and stores the path in BOOKING_DOCUMENT.
     ------------------------------------------------------------------ */
  // Seed rows get the version-8 fields too (approved_at, handover defaults)
  SEED.BOOKINGS.forEach(function (b) {
    Object.keys(HANDOVER_DEFAULTS).forEach(function (k) { if (b[k] === undefined) b[k] = HANDOVER_DEFAULTS[k]; });
    if (b.approved_at === undefined) b.approved_at = { BK001: "2026-11-03", BK003: "2026-10-16" }[b.bookingID] || "";
  });
  SEED.CUSTOMIZATION.forEach(function (c) {
    Object.keys(HANDOVER_DEFAULTS).forEach(function (k) { if (c[k] === undefined) c[k] = HANDOVER_DEFAULTS[k]; });
    if (c.approved_at === undefined) c.approved_at = "";
    var tl = customTimeline(c); c.estimated_duration_months = tl.months; c.estimated_completion_date = tl.completion;
    var cr = costRange(c.calculated_builtup_sqft, SEED.SETTINGS); c.estimated_cost_min = cr.min; c.estimated_cost_max = cr.max;
  });

  var URH_FILES = (function () {
    var DB_NAME = "urh_files_v1", STORE = "files", dbp = null;
    function open() {
      if (dbp) return dbp;
      dbp = new Promise(function (resolve, reject) {
        if (!window.indexedDB) return reject(new Error("no-indexeddb"));
        var req = window.indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function () { req.result.createObjectStore(STORE); };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
      return dbp;
    }
    function run(mode, fn) {
      return open().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(STORE, mode);
          var r = fn(tx.objectStore(STORE));
          tx.oncomplete = function () { resolve(r && r.result); };
          tx.onerror = function () { reject(tx.error); };
        });
      });
    }
    return {
      put: function (key, blob) { return run("readwrite", function (s) { return s.put(blob, key); }); },
      get: function (key) { return run("readonly", function (s) { return s.get(key); }).catch(function () { return null; }); },
      remove: function (key) { return run("readwrite", function (s) { return s.delete(key); }); }
    };
  })();
  window.URH_FILES = URH_FILES;

  var URH_DB = {
    STORAGE_KEY: STORAGE_KEY,

    /** Full mock database (seed data on first load). */
    get: function () {
      var db = readStore();
      if (!db || !db.BUYER || !db.ADMIN || !db.PROPERTIES || !db.BOOKINGS) {
        db = clone(SEED);
        db.uiVersion = DATA_VERSION;
        writeStore(db);
      }
      // v10: new staff accounts (Head / Property / Customization Admins, 4 designers) and NO buyers.
      // Older saved test data is replaced once with the fresh start, so everything can be redone.
      if ((db.uiVersion || 1) < 10) {
        db = clone(SEED);
        db.uiVersion = DATA_VERSION;
        writeStore(db);
        clearBuyerTraces(true);
      }
      // v11: final staff names, emails and passwords; 3 designers. Buyers and their data are kept.
      if ((db.uiVersion || 1) < 11) {
        db.ADMIN = clone(SEED.ADMIN);
        db.DESIGNER = clone(SEED.DESIGNER);
        var known = db.DESIGNER.map(function (d) { return d.designerID; });
        (db.CUSTOMIZATION || []).forEach(function (c) {   // requests of a removed designer go back to "Pending Assignment"
          if (c.designerID && known.indexOf(c.designerID) === -1) { c.designerID = null; if (c.status !== "Approved") c.status = "Pending Assignment"; }
        });
        db.PROPERTIES.forEach(function (p) {
          var sp = SEED.PROPERTIES.find(function (x) { return x.propertyID === p.propertyID; });
          if (sp) p.adminID = sp.adminID;
        });
        Object.keys(db.PREFS || {}).forEach(function (k) { if (/^designer:D004$/.test(k)) delete db.PREFS[k]; });
        db.uiVersion = 11;
        writeStore(db);
        try {   // someone logged in as the removed designer is signed out
          var ss = JSON.parse(window.localStorage.getItem("urh_session_v1") || "null");
          if (ss && ss.role === "designer" && known.indexOf(ss.id) === -1) window.localStorage.removeItem("urh_session_v1");
        } catch (e) { /* storage blocked */ }
      }
      // Older saved data (before the Designer extension): add the new tables, keep everything else
      var added = false;
      ["DESIGNER", "CUSTOMIZATION", "PREFS"].forEach(function (k) {
        if (!db[k]) { db[k] = clone(SEED[k]); added = true; }
      });
      // Newer fields: admin phone, lot availability
      db.ADMIN.forEach(function (a) {
        if (a.adminPhone === undefined) { a.adminPhone = a.uiPhone || ""; delete a.uiPhone; added = true; }
      });
      db.PROPERTIES.forEach(function (p) {
        if (p.propertyTotalLots === undefined) {
          var s = SEED.PROPERTIES.find(function (x) { return x.propertyID === p.propertyID; });
          p.propertyTotalLots = s ? s.propertyTotalLots : 100;
          p.propertyAvailableLots = s ? s.propertyAvailableLots : (p.propertyStatus === "Sold Out" ? 0 : 100);
          added = true;
        }
      });
      // Data version 2: real prices (incl. SST), unit counts and construction stage
      if ((db.uiVersion || 1) < 2) {
        var FIELDS = ["propertyPrice", "propertyStatus", "propertyTotalLots", "propertyAvailableLots",
                      "propertyStage", "propertyPriceBasis", "propertyPriceOptions", "propertyLocation", "propertyLotSizeOption"];
        db.PROPERTIES.forEach(function (p) {
          var s = SEED.PROPERTIES.find(function (x) { return x.propertyID === p.propertyID; });
          if (s) FIELDS.forEach(function (f) { p[f] = clone(s[f]); });
        });
        // Demo booking BK002 / design CU001 move off sold-out Anggerik Park to Dahlia Idaman
        var bk2 = db.BOOKINGS.find(function (b) { return b.bookingID === "BK002"; });
        var cu1 = db.CUSTOMIZATION.find(function (c) { return c.customizationID === "CU001"; });
        if (bk2 && bk2.propertyID === "P001") { bk2.propertyID = "P003"; bk2.selectedLotSize = "20 x 70 ft"; }
        if (cu1 && cu1.propertyID === "P001") { cu1.propertyID = "P003"; cu1.planImage = "assets/DAHLIA%20IDAMAN/floorplan-fancybox.png"; }
        var bk5 = db.BOOKINGS.find(function (b) { return b.bookingID === "BK005"; });
        if (bk5 && bk5.selectedLotSize === "1,100 sq ft") bk5.selectedLotSize = "Type A1";
        db.uiVersion = 2;
        added = true;
      }
      // Data version 3: buyers choose a unit TYPE (not a lot size); type prices for Angsana / Mawar
      if ((db.uiVersion || 1) < 3) {
        db.PROPERTIES.forEach(function (p) {
          var s = SEED.PROPERTIES.find(function (x) { return x.propertyID === p.propertyID; });
          if (!s) return;
          ["propertyLotSizeOption", "propertyPriceBasis", "propertyPriceOptions"].forEach(function (f) { p[f] = clone(s[f]); });
          if (p.propertyID === "P001") {   // Anggerik Park: 70 units, 50 owned
            ["propertyTotalLots", "propertyAvailableLots", "propertyStatus"].forEach(function (f) { p[f] = clone(s[f]); });
          }
        });
        db.BOOKINGS.forEach(function (b) {
          var p = db.PROPERTIES.find(function (x) { return x.propertyID === b.propertyID; });
          var types = p ? (p.propertyLotSizeOption || []) : [];
          if (!types.length || types.indexOf(b.selectedLotSize) !== -1) return;
          b.selectedLotSize = b.bookingID === "BK003" ? "Grandis" : types[0];
          if (/^Standard Layout/.test(b.selectedDesign || "")) b.selectedDesign = "Standard Layout - " + b.selectedLotSize;
        });
        db.uiVersion = 3;
        added = true;
      }
      // Data version 4: applicant details, payment method and booking documents
      if ((db.uiVersion || 1) < 4) {
        db.BOOKINGS.forEach(function (b) {
          if (b.marital_status !== undefined) return;
          var s = SEED.BOOKINGS.find(function (x) { return x.bookingID === b.bookingID; });
          if (s) {
            APPLICANT_FIELDS.concat(["documents"]).forEach(function (f) { b[f] = clone(s[f]); });
            if (s.bookingStatus === "Action Required" && b.bookingStatus === "Pending") b.bookingStatus = "Action Required";
          } else {
            Object.assign(b, clone(APPLICANT_DEFAULTS), { documents: [] });
          }
        });
        db.uiVersion = 4;
        added = true;
      }
      // Data version 5: existing homes can't be customized. Floorly designs stand on their own
      // (no property / booking link) and every booking uses the developer's standard layout.
      if ((db.uiVersion || 1) < 5) {
        db.CUSTOMIZATION.forEach(function (c) {
          var s = SEED.CUSTOMIZATION.find(function (x) { return x.customizationID === c.customizationID; });
          if (s && /^assets\/(?!demo-designs)/.test(c.planImage || "")) { c.planImage = s.planImage; c.designName = s.designName; }
          c.propertyID = "";
          c.bookingID = "";
        });
        db.BOOKINGS.forEach(function (b) {
          if (b.uiSource === "customize" || /^Custom Floorly Plan/.test(b.selectedDesign || "")) {
            b.uiSource = "existing";
            b.selectedDesign = "Standard Layout - " + b.selectedLotSize;
          }
        });
        db.uiVersion = 5;
        added = true;
      }
      // Data version 6: Floorly multi-level designs on a bungalow lot. Give older requests
      // their lot, floor count and roof so every page can show them.
      if ((db.uiVersion || 1) < 6) {
        db.CUSTOMIZATION.forEach(function (c) {
          var s = SEED.CUSTOMIZATION.find(function (x) { return x.customizationID === c.customizationID; }) || {};
          ["lot_label", "lot_width_ft", "lot_length_ft", "lot_sqft", "is_free_design", "floor_count", "roof_style"].forEach(function (k) {
            if (c[k] === undefined) c[k] = s[k] !== undefined ? s[k] : ({ is_free_design: 1, floor_count: 1, roof_style: "hip" })[k];
          });
        });
        db.uiVersion = 6;
        added = true;
      }
      // Data version 7: the rooftop terrace option was removed from Floorly.
      if ((db.uiVersion || 1) < 7) {
        db.CUSTOMIZATION.forEach(function (c) {
          if (Number(c.has_rooftop) && c.roof_style === "none") c.roof_style = "gable";
          delete c.has_rooftop;
          (c.revisions || []).forEach(function (r) {
            if (r.images) r.images = r.images.filter(function (m) { return m.label !== "Rooftop"; });
          });
        });
        db.uiVersion = 7;
        added = true;
      }
      // Data version 8: site offices, build timeline, buyer notifications and key collection.
      if ((db.uiVersion || 1) < 8) {
        db.PROPERTIES.forEach(function (p) {
          var s = SEED.PROPERTIES.find(function (x) { return x.propertyID === p.propertyID; }) || {};
          ["site_office_name", "site_office_address", "officer_in_charge"].forEach(function (k) {
            if (p[k] === undefined) p[k] = s[k] || (k === "site_office_name" ? p.propertyName + " Site Office" : (k === "site_office_address" ? p.propertyName + ", " + (p.propertyLocation || "") : "Site Officer"));
          });
        });
        db.BOOKINGS.forEach(function (b) {
          Object.keys(HANDOVER_DEFAULTS).forEach(function (k) { if (b[k] === undefined) b[k] = HANDOVER_DEFAULTS[k]; });
          if (b.approved_at === undefined) b.approved_at = (b.bookingStatus === "Approved" || b.bookingStatus === "Confirmed") ? (b.uiConfirmedDate || addMonths(b.bookingDate, 0)) : "";
        });
        db.CUSTOMIZATION.forEach(function (c) {
          var s = SEED.CUSTOMIZATION.find(function (x) { return x.customizationID === c.customizationID; }) || {};
          if (c.calculated_builtup_sqft === undefined) c.calculated_builtup_sqft = s.calculated_builtup_sqft || (Number(c.floor_count || 1) >= 2 ? 2400 : 1300);
          if (c.approved_at === undefined) c.approved_at = c.status === "Approved" ? (s.approved_at || c.submittedDate) : "";
          Object.keys(HANDOVER_DEFAULTS).forEach(function (k) { if (c[k] === undefined) c[k] = HANDOVER_DEFAULTS[k]; });
        });
        if (!db.NOTIFICATION) db.NOTIFICATION = clone(SEED.NOTIFICATION);
        db.uiVersion = 8;
        added = true;
      }
      // v9: the old default rate (RM 250-300, Kuala Lumpur prices) becomes RM 180-250
      // (Selangor full package). Only an untouched default is changed; estimates follow.
      if ((db.uiVersion || 1) < 9) {
        var st = db.SETTINGS || {};
        if (!st.rate_v2 && (!st.build_rate_min || (Number(st.build_rate_min) === 250 && Number(st.build_rate_max) === 300))) {
          db.SETTINGS = Object.assign({}, st, { build_rate_min: 180, build_rate_max: 250, rate_v2: 1 });
          (db.CUSTOMIZATION || []).forEach(function (c) {
            if (c.calculated_builtup_sqft) { var cr9 = costRange(c.calculated_builtup_sqft, db.SETTINGS); c.estimated_cost_min = cr9.min; c.estimated_cost_max = cr9.max; }
          });
        }
        db.uiVersion = 9;
        added = true;
      }
      if (!db.NOTIFICATION) { db.NOTIFICATION = []; added = true; }
      if (!db.SETTINGS) { db.SETTINGS = clone(SEED.SETTINGS); added = true; }
      // v12: unit IDs. Properties priced per unit type get a unit count per type (split evenly), plus a prefix.
      if ((db.uiVersion || 1) < 12) {
        db.PROPERTIES.forEach(function (p) {
          var sp = SEED.PROPERTIES.find(function (x) { return x.propertyID === p.propertyID; });
          if (!p.unit_prefix && sp) { p.unit_prefix = sp.unit_prefix; p.unit_code_style = sp.unit_code_style; }
          var seedTyped = sp && hasTypeUnits(sp) && p.propertyPriceBasis === "type" && !hasTypeUnits(p) &&
            JSON.stringify((p.propertyPriceOptions || []).map(function (o) { return o.label; })) === JSON.stringify(sp.propertyPriceOptions.map(function (o) { return o.label; }));
          if (seedTyped) {   // e.g. Angsana Park: 12 units of each of its 9 types (108)
            p.propertyPriceOptions.forEach(function (o, i) { o.units = sp.propertyPriceOptions[i].units; o.sold = sp.propertyPriceOptions[i].sold; });
            syncUnits(p);
          } else if (p.propertyPriceBasis === "type" && (p.propertyPriceOptions || []).length && !hasTypeUnits(p)) {
            var n = p.propertyPriceOptions.length, tot = splitEven(Number(p.propertyTotalLots || 0), n), left = splitEven(Number(p.propertyAvailableLots || 0), n);
            p.propertyPriceOptions.forEach(function (o, i) { var a = Math.min(left[i], tot[i]); o.units = tot[i]; o.sold = tot[i] - a; });
            syncUnits(p);
          }
        });
        db.uiVersion = 12;
        added = true;
      }
      // v13: Orchid Park available units even: 25 left in Type A and 25 in Type A1 (was 20 / 30)
      if ((db.uiVersion || 1) < 13) {
        var orc = db.PROPERTIES.find(function (x) { return x.propertyID === "P007"; });
        var oo = orc && orc.propertyPriceOptions;
        if (oo && oo.length === 2 && Number(oo[0].units) === 50 && Number(oo[1].units) === 50 && Number(oo[0].sold) + Number(oo[1].sold) === 50) {
          oo[0].sold = 25; oo[1].sold = 25; syncUnits(orc);
        }
        db.uiVersion = 13;
        added = true;
      }
      // v14: account IDs that cannot be mistaken for unit IDs: admins AD001, designers DS001, buyers U-0001
      if ((db.uiVersion || 1) < 14) {
        renameAccountIds(db);
        db.uiVersion = 14;
        added = true;
      }
      // v15: owner register for units sold in 2026
      if ((db.uiVersion || 1) < 15) {
        if (!db.UNIT_OWNERS) db.UNIT_OWNERS = clone(SEED.UNIT_OWNERS);
        db.uiVersion = 15;
        added = true;
      }
      // v16: buyer account for the owner of Seroja Park H-001 (amier@email.com / demo1234), linked to the unit
      if ((db.uiVersion || 1) < 16) {
        var seedBuyer = SEED.BUYER[0], mail = seedBuyer.buyerEmail.toLowerCase();
        var acct = db.BUYER.find(function (x) { return String(x.buyerEmail || "").toLowerCase() === mail; });
        if (!acct) {
          var maxN = 0;
          db.BUYER.forEach(function (x) { var n = parseInt(String(x.buyerID).replace("U-", ""), 10); if (!isNaN(n) && n > maxN) maxN = n; });
          acct = Object.assign(clone(seedBuyer), { buyerID: "U-" + ("000" + (maxN + 1)).slice(-4) });
          db.BUYER.push(acct);
        }
        db.UNIT_OWNERS = db.UNIT_OWNERS || {};
        if (db.UNIT_OWNERS["H-001"] && !db.UNIT_OWNERS["H-001"].buyerID) db.UNIT_OWNERS["H-001"].buyerID = acct.buyerID;
        db.uiVersion = 16;
        added = true;
      }
      // v17: proof-of-ownership documents for owners in the register (sample PDFs)
      if ((db.uiVersion || 1) < 17) {
        db.UNIT_OWNERS = db.UNIT_OWNERS || {};
        Object.keys(SEED.UNIT_OWNERS).forEach(function (uid) {
          var r = db.UNIT_OWNERS[uid];
          if (r && !r.documents && SEED.UNIT_OWNERS[uid].documents) r.documents = clone(SEED.UNIT_OWNERS[uid].documents);
        });
        db.uiVersion = 17;
        added = true;
      }
      // v18: sales started in 2025 (UrHome UrFuture booking opens in 2026): H-001 bought in 2025, documents dated 2025
      if ((db.uiVersion || 1) < 18) {
        var h1 = (db.UNIT_OWNERS || {})["H-001"], s1 = SEED.UNIT_OWNERS["H-001"];
        if (h1 && Number(h1.purchaseYear) < 2025) { h1.purchaseYear = 2025; h1.documents = clone(s1.documents); }
        db.uiVersion = 18;
        added = true;
      }
      // v19: one plain set of proof documents shared by every owner (no real names on the PDFs, with stamps)
      if ((db.uiVersion || 1) < 19) {
        Object.keys(db.UNIT_OWNERS || {}).forEach(function (uid) { delete db.UNIT_OWNERS[uid].documents; });
        db.uiVersion = 19;
        added = true;
      }
      // v20: the system was built in 2026, so every owner in the register bought in 2026
      if ((db.uiVersion || 1) < 20) {
        Object.keys(db.UNIT_OWNERS || {}).forEach(function (uid) { db.UNIT_OWNERS[uid].purchaseYear = 2026; });
        db.uiVersion = 20;
        added = true;
      }
      // v21: the website moved to PHP (XAMPP): saved notification links point to the .php pages
      if ((db.uiVersion || 1) < 21) {
        (db.NOTIFICATION || []).forEach(function (n) {
          if (n.link && !/floorly\//.test(n.link)) n.link = String(n.link).replace(/\.html(?=$|[?#])/, ".php");
        });
        db.uiVersion = 21;
        added = true;
      }
      // v22: demo owners (with buyer accounts) for every unit sold in 2026
      if ((db.uiVersion || 1) < 22) {
        addDemoOwners(db);
        db.uiVersion = 22;
        added = true;
      }
      // v23: staff profile photos from assets/staff profile pics/ (only where no photo was uploaded)
      if ((db.uiVersion || 1) < 23) {
        (db.ADMIN || []).concat(db.DESIGNER || []).forEach(function (x) { var id = x.adminID || x.designerID; if (!x.uiPhoto && STAFF_PHOTOS[id]) x.uiPhoto = STAFF_PHOTOS[id]; });
        db.uiVersion = 23;
        added = true;
      }
      if (syncUnitTable(db)) added = true;
      // Construction progress (stages finished, 0-8) drives the buyer's progress billing
      db.PROPERTIES.forEach(function (p) {
        if (p.construction_progress === undefined) {
          var sp = SEED.PROPERTIES.find(function (x) { return x.propertyID === p.propertyID; });
          p.construction_progress = p.propertyStage === "Completed" ? 8 : Number((sp && sp.construction_progress) || 0);
          added = true;
        }
      });
      // New rows (made by Book Now / Floorly) get the key collection fields
      db.BOOKINGS.concat(db.CUSTOMIZATION).forEach(function (r) {
        if (r.handover_status === undefined) { Object.keys(HANDOVER_DEFAULTS).forEach(function (k) { if (r[k] === undefined) r[k] = HANDOVER_DEFAULTS[k]; }); added = true; }
        if (r.approved_at === undefined) { r.approved_at = ""; added = true; }
      });
      db.CUSTOMIZATION.forEach(function (c) { if (c.calculated_builtup_sqft === undefined) { c.calculated_builtup_sqft = Number(c.floor_count || 1) >= 2 ? 2400 : 1300; added = true; } });
      // Automatic building cost (min - max) for designs that don't have one yet
      db.CUSTOMIZATION.forEach(function (c) {
        if (c.estimated_cost_min === undefined) { var cr = costRange(c.calculated_builtup_sqft, db.SETTINGS); c.estimated_cost_min = cr.min; c.estimated_cost_max = cr.max; added = true; }
      });
      // Keep the calculated fields of designs in step (size, months, completion date)
      db.CUSTOMIZATION.forEach(function (c) {
        var tl = customTimeline(c);
        if (c.estimated_duration_months !== tl.months || c.estimated_completion_date !== tl.completion) {
          c.estimated_duration_months = tl.months; c.estimated_completion_date = tl.completion; added = true;
        }
      });
      db.PROPERTIES.forEach(function (p) {
        if (!p.propertyStage) { p.propertyStage = "Completed"; added = true; }
        if (!p.propertyPriceBasis) { p.propertyPriceBasis = "single"; p.propertyPriceOptions = []; added = true; }
      });
      if (added) writeStore(db);
      return db;
    },

    save: function (db) {
      writeStore(db);
    },

    /** Restore the original sample data (used by the Developer Preview page). */
    reset: function () {
      var db = clone(SEED);
      db.uiVersion = DATA_VERSION;
      writeStore(db);
      clearBuyerTraces(false);
      return db;
    },

    seed: function () {
      return clone(SEED);
    },

    /** Next ID for a table, e.g. nextId("BUYER", "buyerID", "U-") -> "U-0006", nextId("ADMIN", "adminID", "AD") -> "AD008". */
    nextId: function (table, key, prefix) {
      var rows = this.get()[table] || [];
      var max = 0;
      rows.forEach(function (row) {
        var n = parseInt(String(row[key]).replace(prefix, ""), 10);
        if (!isNaN(n) && n > max) max = n;
      });
      var width = prefix === "U-" ? 4 : 3;   // buyers U-0001; admins AD001; designers DS001; bookings BK001
      return prefix + String(max + 1).padStart(width, "0");
    },

    findBuyerByEmail: function (email) {
      email = String(email || "").trim().toLowerCase();
      return this.get().BUYER.find(function (b) { return b.buyerEmail.toLowerCase() === email; }) || null;
    },

    findAdminByEmail: function (email) {
      email = String(email || "").trim().toLowerCase();
      return this.get().ADMIN.find(function (a) { return a.adminEmail.toLowerCase() === email; }) || null;
    },

    getBuyer: function (id) {
      return this.get().BUYER.find(function (b) { return b.buyerID === id; }) || null;
    },

    getAdmin: function (id) {
      return this.get().ADMIN.find(function (a) { return a.adminID === id; }) || null;
    },

    getProperty: function (id) {
      return this.get().PROPERTIES.find(function (p) { return p.propertyID === id; }) || null;
    },

    bookingsForBuyer: function (buyerID) {
      return this.get().BOOKINGS
        .filter(function (b) { return b.buyerID === buyerID; })
        .sort(function (a, b) { return b.bookingDate.localeCompare(a.bookingDate); });
    },

    getDesigner: function (id) {
      return this.get().DESIGNER.find(function (d) { return d.designerID === id; }) || null;
    },

    findDesignerByEmail: function (email) {
      email = String(email || "").trim().toLowerCase();
      return this.get().DESIGNER.find(function (d) { return d.designerEmail.toLowerCase() === email; }) || null;
    },

    getCustomization: function (id) {
      return this.get().CUSTOMIZATION.find(function (c) { return c.customizationID === id; }) || null;
    },

    customizationsForBuyer: function (buyerID) {
      return this.get().CUSTOMIZATION
        .filter(function (c) { return c.buyerID === buyerID; })
        .sort(function (a, b) { return b.submittedDate.localeCompare(a.submittedDate); });
    },

    customizationsForDesigner: function (designerID) {
      return this.get().CUSTOMIZATION
        .filter(function (c) { return c.designerID === designerID; })
        .sort(function (a, b) { return b.submittedDate.localeCompare(a.submittedDate); });
    },

    customizationForBooking: function (bookingID) {
      if (!bookingID) return null;
      return this.get().CUSTOMIZATION.find(function (c) { return c.bookingID === bookingID; }) || null;
    },

    /** Update one row in a table and save. Returns the updated row. */
    update: function (table, key, id, changes) {
      var db = this.get();
      var row = (db[table] || []).find(function (r) { return r[key] === id; });
      if (!row) return null;
      Object.assign(row, changes);
      this.save(db);
      return row;
    },

    prefs: function (role, id) {
      var p = (this.get().PREFS || {})[role + ":" + id] || {};
      return Object.assign({ notifyStatus: true, notifyFeedback: true, notifyPromo: false, compactTables: false }, p);
    },

    savePrefs: function (role, id, prefs) {
      var db = this.get();
      db.PREFS = db.PREFS || {};
      db.PREFS[role + ":" + id] = prefs;
      this.save(db);
    },

    /**
     * Estimated price breakdown for a booking (sample figures for the UI):
     * price of the chosen type or stage (incl. SST) + customization estimate.
     */
    SST_NOTE: "All prices include SST.",

    /**
     * Everything a screen needs to show a property's price and units.
     * { basis, stage, from, current, currentLabel, options[], total, available, sold, soldOut }
     *   basis "stage": options = Early Booked / Booking After Finished; current = the one for the stage now
     *   basis "type":  options = unit types, each with units / sold / available
     */
    pricing: function (p) {
      p = p || {};
      var basis = p.propertyPriceBasis || "single";
      var stage = p.propertyStage || "Completed";
      var opts = clone(p.propertyPriceOptions || []);
      var out = {
        basis: opts.length ? basis : "single",
        stage: stage,
        from: Number(p.propertyPrice || 0),
        current: Number(p.propertyPrice || 0),
        currentLabel: "",
        options: opts,
        total: Number(p.propertyTotalLots || 0),
        available: Number(p.propertyAvailableLots || 0)
      };
      if (out.basis === "stage") {
        opts.forEach(function (o) { o.current = o.appliesTo === stage; });
        var cur = opts.find(function (o) { return o.current; }) || opts[0];
        out.current = Number(cur.price);
        out.currentLabel = cur.label;
        out.from = Math.min.apply(null, opts.map(function (o) { return Number(o.price); }));
      } else if (out.basis === "type") {
        out.perTypeUnits = hasTypeUnits(p);
        if (out.perTypeUnits) {
          out.total = 0; out.available = 0;
          opts.forEach(function (o) {
            o.units = Number(o.units || 0);
            o.sold = Number(o.sold || 0);
            o.available = Math.max(0, o.units - o.sold);
            out.total += o.units;
            out.available += o.available;
          });
        } else {
          opts.forEach(function (o) { o.available = out.available; });   // all types share one pool of units
        }
        out.from = Math.min.apply(null, opts.map(function (o) { return Number(o.price); }));
        out.current = out.from;
      }
      out.sold = Math.max(0, out.total - out.available);
      out.soldOut = out.available <= 0;
      return out;
    },

    /** Price that applies to a booking of this property and lot / unit type. */
    priceFor: function (p, lot) {
      var pr = this.pricing(p);
      if (pr.basis === "type") {
        var o = pr.options.find(function (x) { return x.label === lot; });
        return { price: o ? Number(o.price) : pr.from, label: o ? o.label : "" };
      }
      return { price: pr.current, label: pr.currentLabel };
    },

    /** Units left for one unit type (type pricing) or for the whole property. */
    unitsLeft: function (p, lot) {
      var pr = this.pricing(p);
      if (pr.basis === "type" && pr.perTypeUnits && lot) {
        var o = pr.options.find(function (x) { return x.label === lot; });
        return o ? o.available : 0;
      }
      return pr.available;
    },

    /**
     * Take (delta = 1) or give back (delta = -1) one unit when a booking is
     * confirmed / un-confirmed. Changes the property inside the given db object.
     */
    takeUnit: function (db, propertyID, lot, delta, bookingID) {
      var p = db.PROPERTIES.find(function (x) { return x.propertyID === propertyID; });
      if (!p) return null;
      if (bookingID) {
        if (!db.UNIT) syncUnitTable(db);
        var pool = poolFor(p, lot);
        if (delta > 0 && !db.UNIT.some(function (u) { return u.bookingID === bookingID; })) {
          // the lowest free unit of that type goes to this booking
          var free = db.UNIT.filter(function (u) { return u.propertyID === propertyID && u.unitID.indexOf(pool.code + "-") === 0 && u.unitStatus === "Available"; })
            .sort(function (a, b) { return a.unitNo - b.unitNo; })[0];
          if (free) { free.unitStatus = "Sold"; free.bookingID = bookingID; }
        } else if (delta < 0) {
          db.UNIT.forEach(function (u) { if (u.bookingID === bookingID) { u.bookingID = null; u.unitStatus = "Available"; } });
        }
      }
      if (p.propertyPriceBasis === "type" && hasTypeUnits(p)) {
        var o = p.propertyPriceOptions.find(function (x) { return x.label === lot; }) || p.propertyPriceOptions[0];
        o.sold = Number(o.sold || 0) + delta;
      } else {
        p.propertyAvailableLots = Number(p.propertyAvailableLots || 0) - delta;
        p.propertyAvailableLots = Math.min(Number(p.propertyTotalLots || 0), Math.max(0, p.propertyAvailableLots));
      }
      syncUnits(p);
      if (bookingID) syncUnitTable(db);
      return p;
    },
    /** The unit a booking holds (after it is confirmed), or null. */
    unitForBooking: function (bookingID) {
      return (this.get().UNIT || []).find(function (u) { return u.bookingID === bookingID; }) || null;
    },
    /** Units of one property, in ID order. */
    /** Proof-of-ownership documents of a unit (owner register), e.g. SPA, vacant possession letter, land title. */
    ownershipDocsFor: ownershipDocsFor,
    ownershipDocs: function (unitID) {
      return ownershipDocsFor(unitID, (this.get().UNIT_OWNERS || {})[unitID]);
    },
    /** Homes a buyer owns that were sold in 2026 (from the owner register). */
    ownedUnitsOf: function (buyerID) {
      return (this.get().UNIT || []).filter(function (u) { return u.ownerBuyerID === buyerID && !u.bookingID; });
    },
    unitsOf: function (propertyID) {
      return (this.get().UNIT || []).filter(function (u) { return u.propertyID === propertyID; });
    },
    /** The unit a confirm would give this booking right now (lowest free of its type). */
    nextFreeUnit: function (b) {
      var p = this.getProperty(b.propertyID);
      if (!p) return null;
      var pool = poolFor(p, b.selectedLotSize);
      return this.unitsOf(p.propertyID).filter(function (u) { return u.unitID.indexOf(pool.code + "-") === 0 && u.unitStatus === "Available"; })
        .sort(function (a, c) { return a.unitNo - c.unitNo; })[0] || null;
    },
    unitPools: unitPools,

    syncUnits: syncUnits,
    HQ_OFFICE: HQ_OFFICE,
    HANDOVER_STEPS: HANDOVER_STEPS,
    TIME_SLOTS: TIME_SLOTS,
    SQFT_PER_M2: SQFT_PER_M2,
    addMonths: addMonths,
    todayIso: todayIso,
    buildMonths: buildMonths,
    /** Admin's building rates (RM per sq ft). */
    buildRates: function () { var s = this.get().SETTINGS || {}; return { build_rate_min: Number(s.build_rate_min || RATE_DEFAULT.build_rate_min), build_rate_max: Number(s.build_rate_max || RATE_DEFAULT.build_rate_max) }; },
    /* ---------------------------------------------------------------- admin roles (one Admin actor, 3 access levels) */
    ADMIN_ROLES: ["Head Admin", "Property Admin", "Customization Admin"],
    /** Role of an admin account. Accounts saved before roles existed count as Head Admin. */
    adminRole: function (a) { return (a && a.adminRole) || "Head Admin"; },
    /**
     * What an admin may see and do.
     *  Head Admin          : everything (developer management)
     *  Property Admin      : only the properties assigned to them, and those properties' bookings
     *  Customization Admin : Floorly customization requests, designers and the building cost rate
     */
    adminScope: function (a) {
      var role = this.adminRole(a), head = role === "Head Admin", prop = role === "Property Admin", cust = role === "Customization Admin";
      var mine = prop && a ? this.get().PROPERTIES.filter(function (p) { return p.adminID === a.adminID; }).map(function (p) { return p.propertyID; }) : null;
      return {
        role: role, head: head, property: prop, customization: cust,
        propertyIDs: mine,                                  // null = every property
        ownsProperty: function (id) { return !mine || mine.indexOf(id) !== -1; },
        canProperties: head || prop, canAddProperty: head,
        canBookings: head || prop, canCustomizations: head || cust,
        canUsers: head || cust, designersOnly: cust,
        canRates: head || cust, canDev: head
      };
    },

    /**
     * Head Admin tool: delete every buyer and everything that belongs to them (bookings, documents,
     * designs, notifications, preferences). Staff, properties and settings stay. Units go back on sale.
     */
    deleteAllBuyers: function () {
      var db = this.get(), n = { buyers: db.BUYER.length, bookings: db.BOOKINGS.length, designs: db.CUSTOMIZATION.length };
      var self = this;
      // Confirmed bookings hold a unit: give each one back before the booking is removed
      db.BOOKINGS.forEach(function (bk) { if (bk.bookingStatus === "Confirmed") self.takeUnit(db, bk.propertyID, bk.selectedLotSize, -1, bk.bookingID); });
      db.BUYER = []; db.BOOKINGS = []; db.CUSTOMIZATION = []; db.NOTIFICATION = [];
      Object.keys(db.PREFS || {}).forEach(function (k) { if (k.indexOf("buyer:") === 0) delete db.PREFS[k]; });
      this.save(db);
      clearBuyerTraces(false);
      return n;
    },
    /** Payment plan (progress billing + monthly bank instalment) for a booking or approved design. */
    paymentPlan: function (rec, kind, opts) { return paymentPlan(this.get(), rec, kind, opts); },
    monthlyInstalment: monthlyInstalment,
    PAYMENT_STAGES: PAYMENT_STAGES,
    BUILD_STAGE_NAMES: BUILD_STAGE_NAMES,
    /** What the building price covers (materials, labour, contractor) in RM for a size. */
    costBreakdown: function (sqft) { return costBreakdown(sqft, this.buildRates()); },
    /** Same split for an estimate that is already saved (keeps its own min - max). */
    breakdownFromRange: function (min, max) {
      var round = function (v) { return Math.round(v / 100) * 100; };
      min = Number(min || 0); max = Number(max || min);
      return COST_PACKAGE.map(function (p) { return { group: p.group, name: p.name, share: p.share, icon: p.icon, items: p.items, min: round(min * p.share / 100), max: round(max * p.share / 100) }; });
    },
    COST_PACKAGE: COST_PACKAGE,
    costRange: function (sqft) { return costRange(sqft, this.buildRates()); },
    customTimeline: customTimeline,
    bookingTimeline: function (b) { return bookingTimeline(b, this.getProperty(b && b.propertyID)); },
    keyCode: keyCode,

    /* ---------------- notifications (buyer) ---------------- */
    notificationsFor: function (buyerID) {
      return (this.get().NOTIFICATION || []).filter(function (n) { return n.buyerID === buyerID; })
        .sort(function (a, b) { return String(b.created_at).localeCompare(String(a.created_at)); });
    },
    unreadCount: function (buyerID) {
      return this.notificationsFor(buyerID).filter(function (n) { return !Number(n.is_read); }).length;
    },
    /** Add an alert inside a db object (caller saves). Same type + record is only sent once. */
    notifyIn: function (db, buyerID, type, title, message, link, relatedID) {
      db.NOTIFICATION = db.NOTIFICATION || [];
      if (db.NOTIFICATION.some(function (n) { return n.buyerID === buyerID && n.notif_type === type && n.related_id === relatedID; })) return null;
      var max = 0;
      db.NOTIFICATION.forEach(function (n) { var k = parseInt(String(n.notificationID).replace(/\D/g, ""), 10); if (k > max) max = k; });
      var d = new Date(), local = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
      var n = { notificationID: "N" + String(max + 1).padStart(3, "0"), buyerID: buyerID, notif_type: type, title: title,
        message: message, link: link || "", related_id: relatedID || "", is_read: 0, created_at: local };
      db.NOTIFICATION.push(n);
      return n;
    },
    markRead: function (buyerID, id) {
      var db = this.get();
      (db.NOTIFICATION || []).forEach(function (n) { if (n.buyerID === buyerID && (!id || n.notificationID === id)) n.is_read = 1; });
      this.save(db);
    },
    /** Message for an approval, with the completion estimate. */
    approvalMessage: function (rec, kind) {
      if (kind === "customization") {
        var tl = customTimeline(rec);
        return "Congrats! Your property customization has been approved. Estimated completion: " + window.URH.formatDate(tl.completion) + " (" + tl.months + " months).";
      }
      var bt = this.bookingTimeline(rec);
      return "Congrats! Your property booking has been approved. Estimated completion: " +
        (bt.ready ? window.URH.formatDate(bt.completion) + " (0 months, the home is already completed)" : bt.text) + ".";
    },
    /** Set approved_at (first time) and alert the buyer. Works on a db object (caller saves). */
    approveIn: function (db, rec, kind) {
      if (!rec.approved_at) rec.approved_at = todayIso();
      if (kind === "customization") {
        var tl = customTimeline(rec);
        rec.estimated_duration_months = tl.months; rec.estimated_completion_date = tl.completion;
        return this.notifyIn(db, rec.buyerID, "customization_approved", "Customization approved", this.approvalMessage(rec, kind), "customization-status.php?id=" + rec.customizationID, rec.customizationID);
      }
      return this.notifyIn(db, rec.buyerID, "booking_approved", "Booking approved", this.approvalMessage(rec, kind), "my-bookings.php?id=" + rec.bookingID, rec.bookingID);
    },

    /* ---------------- key collection ---------------- */
    /** Where the keys are handed over. type: site_office | hq_office | owner_lot */
    venueFor: function (rec, type) {
      var custom = !rec.bookingID || rec.uiSource === "customize";
      if (!custom) {
        var p = this.getProperty(rec.propertyID) || {};
        return { type: "site_office", name: p.site_office_name || (p.propertyName || "") + " Site Office", address: p.site_office_address || p.propertyLocation || "", officer: p.officer_in_charge || "Site Officer" };
      }
      if (type === "owner_lot") return { type: "owner_lot", name: "On-Site at Owner's Lot", address: rec.handover_venue_address && rec.handover_location_type === "owner_lot" ? rec.handover_venue_address : "", officer: HQ_OFFICE.officer };
      return { type: "hq_office", name: HQ_OFFICE.name, address: HQ_OFFICE.address, officer: HQ_OFFICE.officer };
    },
    venueChoices: function (rec) {
      var custom = !rec.bookingID || rec.uiSource === "customize";
      return custom ? ["hq_office", "owner_lot"] : ["site_office"];
    },
    /** Admin: change the key status of a booking or customized home. table: BOOKINGS | CUSTOMIZATION */
    setHandover: function (table, id, changes) {
      var db = this.get();
      var key = table === "BOOKINGS" ? "bookingID" : "customizationID";
      var rec = (db[table] || []).find(function (r) { return r[key] === id; });
      if (!rec) return null;
      var was = rec.handover_status || "Not Ready";
      Object.assign(rec, changes);
      var link = table === "BOOKINGS" ? "my-bookings.php?id=" + id + "#keys" : "customization-status.php?id=" + id + "#keys";
      var prop = table === "BOOKINGS" ? (db.PROPERTIES.find(function (x) { return x.propertyID === rec.propertyID; }) || {}).propertyName : rec.designName;
      var what = " (" + (prop || "your home") + " · " + id + ")";
      if (rec.handover_status === "Ready for Key Collection" && was === "Not Ready") {
        if (!rec.key_claim_code) rec.key_claim_code = keyCode(rec);
        if (!rec.handover_location_type) { var v = this.venueFor(rec); rec.handover_location_type = v.type; rec.handover_venue_name = v.name; rec.handover_venue_address = v.address; rec.handover_officer = v.officer; }
        this.notifyIn(db, rec.buyerID, "key_ready", "Your keys are ready", "Your home is ready! You can now claim your key." + what + " Pick a date and time for key collection.", link, id);
      }
      if (rec.handover_status === "Appointment Scheduled" && was !== "Appointment Scheduled") {
        rec.key_appointment_confirmed = 1;
        this.notifyIn(db, rec.buyerID, "key_appointment", "Key collection confirmed",
          "Your key collection" + what + " is confirmed for " + window.URH.formatDate(rec.key_appointment_date) + ", " + rec.key_time_slot + " at " + rec.handover_venue_name + ". Bring your Key Collection Pass.", link, id + ":" + rec.key_appointment_date + ":" + rec.key_time_slot);
      }
      if (rec.handover_status === "Keys Collected" && was !== "Keys Collected") {
        if (!rec.keys_collected_at) rec.keys_collected_at = todayIso();
        this.notifyIn(db, rec.buyerID, "keys_collected", "Keys collected", "Your keys" + what + " were handed over on " + window.URH.formatDate(rec.keys_collected_at) + ". Welcome home!", link, id);
      }
      this.save(db);
      return rec;
    },
    DOC_TYPES: DOC_TYPES,
    BOOKING_OPTIONS: BOOKING_OPTIONS,
    APPLICANT_DEFAULTS: APPLICANT_DEFAULTS,
    requiredDocs: requiredDocs,
    docType: docType,
    docsReady: docsReady,
    buyerStatus: buyerStatus,
    /** Where a design belongs: Floorly designs are own designs, not tied to an existing home. */
    designPlace: function (c) {
      var p = c && c.propertyID ? this.getProperty(c.propertyID) : null;
      return p ? p.propertyName : "Own design (Floorly)";
    },
    getBooking: function (id) { return this.get().BOOKINGS.find(function (b) { return b.bookingID === id; }) || null; },
    hasTypeUnits: hasTypeUnits,

    priceBreakdown: function (booking) {
      var p = this.getProperty(booking.propertyID) || {};
      var pf = this.priceFor(p, booking.selectedLotSize);
      var c = this.customizationForBooking(booking.bookingID);
      var custom = c && c.status !== "Rejected" ? Number(c.costEstimate || 0) : 0;
      return {
        base: pf.price,
        baseLabel: pf.label,
        lot: 0,
        customization: custom,
        customizationStatus: c ? c.status : "",
        total: pf.price + custom
      };
    },

    addBuyer: function (data) {
      var db = this.get();
      var buyer = Object.assign({
        buyerID: this.nextId("BUYER", "buyerID", "U-"),
        buyerFName: "",
        buyerLName: "",
        buyerICNumber: "",
        buyerGender: "",
        buyerPhoneNumber: "",
        buyerAddress: "",
        buyerEmail: "",
        buyerPassword: "",
        buyerSalary: 0,
        uiPhoto: ""
      }, data);
      db.BUYER.push(buyer);
      this.save(db);
      return buyer;
    }
  };

  window.URH_DB = URH_DB;
})(window);
