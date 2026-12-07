import { planFromRects } from "./planner.js";
let n = 0;
const r = (name, x, y, w, h, floor) => ({
    name,
    x,
    y,
    w,
    h,
    floor,
});
const door = (x, y, rot = 0, w = 90) => ({ id: `t${n++}`, type: "door", x, y, w, rot });
const win = (x, y, rot = 0, w = 140) => ({ id: `t${n++}`, type: "window", x, y, w, rot });
export const TEMPLATES = [
    {
        id: "studio",
        name: "Studio Apartment",
        category: "Apartment",
        description: "Open living and sleeping area with a compact kitchen.",
        plan: planFromRects([r("Living & Bed", 0, 0, 450, 500, "wood"), r("Kitchen", 450, 0, 200, 300, "tile"), r("Bathroom", 450, 300, 200, 200, "tile")], [door(120, 500), door(450, 400, 90, 80), door(450, 150, 90, 90), win(225, 0, 0, 180), win(550, 0, 0, 100)]),
    },
    {
        id: "one-bed",
        name: "One-Bedroom Flat",
        category: "Apartment",
        description: "Separate bedroom, walk-in closet and a bright living room.",
        plan: planFromRects([
            r("Living Room", 0, 0, 550, 450, "wood"),
            r("Kitchen", 0, 450, 300, 250, "tile"),
            r("Hallway", 300, 450, 250, 250, "stone"),
            r("Bedroom", 550, 0, 450, 400, "carpet"),
            r("Bathroom", 550, 400, 250, 300, "tile"),
            r("Closet", 800, 400, 200, 300, "wood"),
        ], [
            door(425, 700),
            door(150, 450, 0, 90),
            door(425, 450, 0, 90),
            door(550, 300, 90),
            door(550, 550, 90, 80),
            door(900, 400, 0, 80),
            win(275, 0, 0, 200),
            win(775, 0, 0, 180),
            win(0, 225, 90, 160),
        ]),
    },
    {
        id: "family",
        name: "Family House",
        category: "House",
        description: "Two bedrooms, a big kitchen and an open living space.",
        plan: planFromRects([
            r("Living Room", 0, 0, 600, 500, "wood"),
            r("Kitchen & Dining", 600, 0, 400, 500, "tile"),
            r("Bedroom", 0, 500, 400, 400, "carpet"),
            r("Bathroom", 400, 500, 200, 250, "tile"),
            r("Hall", 400, 750, 200, 150, "stone"),
            r("Kids Room", 600, 500, 400, 400, "carpet"),
            r("Terrace", 0, -250, 1000, 250, "deck"),
        ], [
            door(500, 900),
            door(300, 0, 0, 160),
            door(600, 250, 90, 120),
            door(400, 820, 90),
            door(600, 820, 90),
            door(500, 750, 0, 80),
            win(1000, 250, 90, 200),
            win(200, 900, 0, 160),
            win(800, 900, 0, 160),
            win(0, 250, 90, 180),
        ]),
    },
    {
        id: "loft",
        name: "Open Loft",
        category: "Apartment",
        description: "One large open-plan space with a tucked-away bedroom.",
        plan: planFromRects([r("Loft", 0, 0, 800, 600, "wood"), r("Bathroom", 800, 0, 300, 250, "tile"), r("Bedroom", 800, 250, 300, 350, "carpet")], [door(150, 600), door(800, 120, 90, 80), door(800, 420, 90), win(200, 0, 0, 220), win(560, 0, 0, 220), win(1100, 420, 90, 160)], [{ id: "tw1", x1: 300, y1: 600, x2: 300, y2: 380 }]),
    },
    {
        id: "cabin",
        name: "Tiny Cabin",
        category: "House",
        description: "A cosy cabin with a storage nook and a front deck.",
        plan: planFromRects([r("Main Room", 0, 0, 350, 400, "wood"), r("Shower", 350, 0, 150, 200, "tile"), r("Storage", 350, 200, 150, 200, "stone"), r("Deck", 0, 400, 500, 160, "deck")], [door(175, 400), door(350, 100, 90, 70), door(350, 300, 90, 70), win(175, 0, 0, 160)]),
    },
    {
        id: "office",
        name: "Home Office",
        category: "Office",
        description: "Work area, a small meeting room and a WC.",
        plan: planFromRects([r("Workspace", 0, 0, 450, 500, "carpet"), r("Meeting Room", 450, 0, 250, 300, "wood"), r("WC", 450, 300, 250, 200, "tile")], [door(200, 500), door(450, 150, 90), door(450, 400, 90, 80), win(225, 0, 0, 220), win(700, 150, 90, 140)]),
    },
];
export const TEMPLATE_CATEGORIES = ["All", "Apartment", "House", "Office"];
