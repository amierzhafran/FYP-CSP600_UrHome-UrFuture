<div align="center">

<h1>UrHome UrFuture</h1>

<h3>Web-Based Residential Property Booking and Customization System</h3>

<img src="assets/logo/LOGO%20LATEST%20TRANSPARENT.png" alt="UrHome UrFuture logo" width="170">

<p>A Malaysian property booking and custom bungalow (<code>Rumah Banglo Malaysia</code>) design web application.<br>
Browse residential developments, book a unit online, follow your payment plan and design your own banglo in 2D and 3D.</p>

<p>
<img src="https://img.shields.io/badge/PHP-8-777BB4?logo=php&logoColor=white" alt="PHP">
<img src="https://img.shields.io/badge/MySQL-MariaDB-4479A1?logo=mysql&logoColor=white" alt="MySQL">
<img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/XAMPP-FB7A24?logo=xampp&logoColor=white" alt="XAMPP">
<img src="https://img.shields.io/badge/Status-Working%20Prototype-660033" alt="Status: Working Prototype">
<img src="https://img.shields.io/badge/UiTM-CSP600%20FYP-5B2C83" alt="UiTM CSP600 FYP">
</p>

</div>

<p align="center">
  <img src="docs/preview.png" alt="UrHome UrFuture screens: home page, buyer dashboard, admin dashboard and the Floorly designer" width="100%">
</p>

## About the project

**UrHome UrFuture: Web-Based Residential Property Booking and Customization System** is a Final Year Project (FYP) at Universiti Teknologi MARA (UiTM). It brings property discovery, online booking, document verification and custom house design into one website for **buyers**, **admins** and **designers**.

The system runs on **PHP and MySQL** (XAMPP). Accounts, bookings, units and designs are saved in the `urhome_urfuture` database, and passwords are stored hashed. The built-in **Floorly** designer lets buyers draw their own bungalow and send it to a designer for review. All buyers, owners, bookings and documents in the system are demo data.

## Features

| Area | Included screens and interactions |
|---|---|
| **Buyers** | Sign up and log in, forgot password, browse 8 developments, property details with unit types and lot sizes, booking form with document upload, booking status, booking slip and payment plan, key handover, proof of ownership, notifications, profile with family and joint-ownership details |
| **Floorly designer** | 2D floor plan editor and 3D view, ready-made templates, Malaysian bungalow lot sizes, furniture, built-up area and cost estimate, send design to a designer |
| **Property Admin** | Manage properties, unit types, prices and units, verify booking documents, approve and confirm bookings, set key handover |
| **Customization Admin** | Review incoming design requests and assign them to a verified designer |
| **Head Admin** | Whole-organization view with staff photos, manage buyers, admins and designers, building cost settings |
| **Designers** | Assigned design requests, review messages, request revisions, approve the design with a cost estimate |
| **Usability** | Responsive on desktop and mobile (iPhone 15), "email already taken" check, confirmation before deleting, clear status badges |

## Booking journey

1. **Choose a home:** the buyer browses a development and picks a unit type and lot size.
2. **Book and upload:** the buyer fills in the booking form (marital status, spouse details, payment method) and uploads MyKad and payslip.
3. **Verify:** the Property Admin checks the documents and approves them, or asks the buyer to re-upload with a remark.
4. **Confirm:** the admin confirms the booking and the system assigns the lowest free unit.
5. **Slip and payment plan:** the buyer gets a booking slip, unit number and payment plan, with a pop-up notification.
6. **Keys and ownership:** key handover is arranged, and the proof of ownership documents appear in the buyer's account.

## Custom design journey

1. **Design:** the buyer draws a house in Floorly (lot, floors, rooms, roof).
2. **Send for review:** the system calculates the built-up area, cost estimate and duration.
3. **Assign:** the Customization Admin assigns a verified designer.
4. **Review:** the designer requests a revision with feedback, or approves the design and cost estimate.
5. **Result:** the buyer sees the approved design, cost and estimated completion date.

## Run locally

1. Install [XAMPP](https://www.apachefriends.org/) and copy this folder to your PC, for example `D:\UrHome UrFuture`.
2. Point Apache to the folder: create `C:\xampp\apache\conf\extra\httpd-urhome.conf` and include it from `httpd.conf`:

   ```apache
   Alias /urhome "D:/UrHome UrFuture/"
   <Directory "D:/UrHome UrFuture">
       Options FollowSymLinks
       AllowOverride All
       Require local
   </Directory>
   ```

3. Start **Apache** and **MySQL** in the XAMPP Control Panel. The database settings are in `includes/config.php` (MySQL on port 3307 by default).
4. Open `http://localhost/urhome/install.php` once to create the `urhome_urfuture` database from `database/urhome_urfuture.sql`.
5. Open `http://localhost/urhome/`. phpMyAdmin is at `http://localhost/phpmyadmin/`.

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Head Admin | `amier@urhome.my` | `head1234` |
| Property Admin | `afiq@urhome.my` | `admin1234` |
| Customization Admin | `adib@urhome.my` | `custom1234` |
| Designer | listed in **Manage Users → Designers** | `designer1234` |
| Buyer (home owner) | `mingsiang@email.com` | `demo1234` |

## Useful starting pages

| Page | File |
|---|---|
| Home | [index.php](index.php) |
| Our homes | [homes.php](homes.php) |
| Log in / Sign up | [login.php](login.php) · [signup.php](signup.php) |
| Make a booking | [make-booking.php](make-booking.php) |
| Buyer dashboard | [user/dashboard.php](user/dashboard.php) |
| Admin dashboard | [admin/dashboard.php](admin/dashboard.php) |
| Designer dashboard | [designer/dashboard.php](designer/dashboard.php) |
| Floorly designer | [floorly/index.php](floorly/index.php) · [floorly/editor.php](floorly/editor.php) |

## Repository structure

```
urhome-urfuture/
├── admin/            Admin pages (dashboard, properties, bookings, users, organization, settings)
├── api/              auth.php (login, password reset) and state.php (save and load app data)
├── assets/
│   ├── css/          Styles
│   ├── js/           Page scripts, data layer and session handling
│   ├── logo/         UrHome UrFuture and UiTM logos
│   └── <PROPERTY>/   Photos for each of the 8 developments
├── database/         urhome_urfuture.sql (tables and demo data)
├── designer/         Designer pages
├── floorly/          Floorly 2D/3D house designer
├── includes/         config.php, db.php, session.php
├── sample-upload-files/  Sample MyKad / payslip files for testing bookings
├── user/             Buyer pages
├── index.php         Public home page
├── install.php       One-time database setup (localhost only)
└── *.php             Property pages, booking, login, sign up and about pages
```

## Implementation status

The website, admin areas and designer area work end to end on XAMPP: data is saved to MySQL, and edits made in phpMyAdmin to the main tables (admin, buyer, properties, bookings, designer, customization, notification) are picked up by the site.

Uploaded booking files and Floorly drawings are kept in the browser that created them. Payments are shown as a payment plan only: no real money is processed. The system is a prototype for academic demonstration and is meant to run on `localhost`.

## Acknowledgements & Attributions
- **Property Visuals:** Sample residential development images and renders are sourced from [Myra (Oriental Interest Berhad)](https://www.myra.com.my/) strictly for non-commercial, academic demonstration purposes.
- **UI & Design Reference:** Interface layout and structure adapted for academic prototype development.

## Disclaimer

This is an **academic project** made for the Final Year Project at UiTM. It is **not for commercial use**, and it is not affiliated with, endorsed by or connected to Myra (Oriental Interest Berhad) in any way. All rights to the property images and information belong to their respective owners. All bookings, buyers, owners, prices and documents in the system are **demo data** for testing only, and no real transactions take place.

## Author

[@amierzhafran](https://github.com/amierzhafran)<br>
CSP600 Final Year Project, Universiti Teknologi MARA (UiTM)
