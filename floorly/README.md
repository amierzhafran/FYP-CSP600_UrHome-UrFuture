# Floorly (plain HTML / CSS / JavaScript)

Open `index.html` in a browser — no install, no server, works offline (only the Google Fonts need internet).

- `index.html` landing page — **Get Started** opens the editor straight into **Build** with the wall pen ready
- `editor.html` floor plan editor
  - Left rail (like Planner 5D): **Build** (Draw Walls, Rooms, Smart Wizard, Forms, doors, windows, stairs…), **Furnish**, **Outdoor**, **Templates**
  - Draw walls: click corner by corner on the grid; closing a shape makes a room with its name and area. Esc (or right-click) finishes. Green corner dots can be dragged to reshape.
  - **3D** (or press `T`): real-time Three.js view with doors, windows, floors and furniture. Orbit / Walk (W A S D + drag to look, joystick on touch), Cut / Full walls, save a PNG picture.
- `css/styles.css` all styles
- `js/src/lib/` floor-plan logic (walls, rooms, furniture, templates, describe-a-room, export, projects, storage) and `catalog.js` — the 230+ item furniture catalog
- `js/src/ui/` the screens: `editor.js` (controller), `plan2d.js` (2D drawing), `three3d.js` (3D view), `furnish.js` (Build / Furnish panels), `panels.js`, `glyph.js`, `thumb.js`, `landing.js`
- `js/src/vendor/` Three.js r160 (from floorplan-3d, MIT licence), bundled in so the 3D view works offline
- `js/*.bundle.js` the files the pages load, made from `js/src` with:

```
npx esbuild js/src/ui/editor.js --bundle --format=iife --minify --outfile=js/editor.bundle.js
npx esbuild js/src/ui/landing.js --bundle --format=iife --outfile=js/landing.bundle.js
```

Edit `js/src/...`, then re-run the two esbuild commands. Furniture is defined in `js/src/lib/furniture.js` and `catalog.js`, templates in `templates.js`.
