// Furniture catalog: items, categories (Rooms tab and Categories tab) and the construction / outdoor sets.
// Item row:  kind | label | width | depth | height (cm) | glyph shape | colour tone | elevation (optional)
import { FURNITURE, FURNITURE_BY_KIND } from "./furniture.js";

const ITEMS = `
armchairRed|Red armchair|75|80|85|sofa|red
lounge|Lounge chair|80|90|90|sofa|wood
wingChair|Wing chair|78|82|105|sofa|beige
sofa2|Two-seat sofa|160|85|82|sofa|fabric
sofaCorner|Corner sofa|260|170|82|sofa|gray
sofaGrey|Grey sofa|200|90|80|sofa|gray
pouf|Knitted pouf|50|50|40|round|yellow
ottoman|Ottoman|80|50|42|table|fabric
ottomanRound|Round ottoman|60|60|42|round|beige
cubeShelf|Cube storage|140|38|80|shelf|wood
sideboard|Sideboard|160|42|80|cabinet|wood
display|Display cabinet|90|40|190|cabinet|white
floorLamp|Floor lamp|35|35|165|lamp|metal
arcLamp|Arc lamp|40|40|190|lamp|dark
pendant|Pendant lamp|45|45|40|lamp|yellow|200
tableLamp|Table lamp|30|30|50|lamp|white|75
coffeeRound|Round coffee table|80|80|42|round|wood
coffeeNest|Nesting tables|90|60|45|table|dark
diningRound|Round table|110|110|75|round|wood
diningLong|Long table|220|95|75|table|wood
chairCane|Cane chair|45|50|88|chair|wood
chairModern|Modern chair|48|50|85|chair|dark
stool|Stool|38|38|45|round|wood
wallCab60|Wall cabinet 60|60|35|70|cabinet|white|140
wallCab90|Wall cabinet 90|90|35|70|cabinet|wood|140
hood|Cooker hood|60|50|40|appliance|metal|160
base60|Base cabinet 60|60|60|90|cabinet|white
base120|Base cabinet 120|120|60|90|counter|white
cornerCab|Corner cabinet|90|90|90|cabinet|white
kitchenRow|Kitchen row 300|300|60|90|counter|wood
kitchenSmall|Compact kitchen 180|180|60|90|counter|white
dishwasher|Dishwasher|60|60|85|appliance|metal
oven|Built-in oven|60|58|60|appliance|dark
washer|Washing machine|60|60|85|appliance|white
hob|Hob|60|52|5|stove|dark|90
dryer|Dryer|60|60|85|appliance|white
potSet|Cooking pots|40|40|20|round|metal|90
cuttingBoard|Cutting board|45|30|3|table|wood|90
dishStack|Dish stack|30|30|20|round|white|90
toaster|Toaster|30|20|20|box|white|90
kettle|Kettle|20|20|25|round|white|90
microwave|Microwave|50|40|30|appliance|dark|90
coffeeMachine|Coffee machine|25|35|35|appliance|dark|90
barCart|Bar cart|60|40|85|table|red
barCounter|Bar counter|180|50|105|counter|wood
wineRack|Wine rack|60|30|90|shelf|wood
islandL|Island with seats|220|100|90|counter|white
islandSmall|Small island|120|70|90|counter|wood
kingBed|King bed|180|210|55|bed|white
queenBed|Queen bed|150|205|55|bed|fabric
daybed|Daybed|90|200|45|bed|fabric
dresser|Dresser|110|45|80|cabinet|white
dresser3|Chest of drawers|90|42|110|cabinet|wood
vanity|Vanity table|100|45|75|table|white
nightstand2|Rattan nightstand|45|40|50|box|wood
floatingStand|Floating nightstand|40|32|25|box|white|40
mirrorFloor|Floor mirror|60|6|170|mirror|metal
mirrorRound|Round mirror|60|4|60|mirror|metal|120
mirrorDress|Dressing mirror|50|5|140|mirror|wood
wardrobe2|Sliding wardrobe|240|65|230|cabinet|white
wardrobeSmall|Small wardrobe|100|55|200|cabinet|wood
kidBed|Montessori bed|90|190|60|bed|wood
houseBed|House bed|100|200|140|bed|white
bunk|Bunk bed|100|205|165|bed|wood
bunkHouse|Bunk house bed|130|210|200|bed|white
toyBunny|Plush bunny|35|35|50|round|pink
toyBox|Toy box|60|40|40|box|blue
toyBlocks|Play blocks|40|40|30|box|yellow
playMat|Play mat|140|140|2|rug|green
kidShelf|Kids shelf|90|32|90|shelf|white
kidCabinet|Kids cabinet|80|38|80|cabinet|blue
kidDesk|Kids desk|100|55|58|table|white
crib|Baby crib|70|130|95|bed|white
cradle|Cradle|60|90|80|bed|beige
toiletWall|Wall-hung toilet|36|52|40|toilet|white
bidet|Bidet|36|55|40|toilet|white
basinVanity|Vanity basin|90|50|85|sink|wood
basinDouble|Double basin|150|50|85|sink|white
basinRound|Vessel basin|50|50|90|sink|white
bathFree|Freestanding bath|170|80|60|bath|white
bathCorner|Corner bath|140|140|55|bath|white
showerLong|Walk-in shower|120|90|200|shower|metal
showerCorner|Shower cabin|100|100|210|shower|metal
bathCab|Bathroom cabinet|60|20|70|cabinet|wood|120
mirrorCab|Mirror cabinet|60|15|75|mirror|white|110
bathShelf|Bath shelving|60|30|140|shelf|wood
bathLadder|Ladder shelf|50|30|170|shelf|wood
soap|Soap dispenser|10|10|18|round|dark|90
towelRack|Towel rack|60|12|90|shelf|metal
bathMat|Bath mat|70|50|2|rug|beige
laundryBasket|Laundry basket|40|40|60|round|wood
barStool|Bar stool|40|40|75|round|dark
barStoolBack|Bar chair|45|45|105|chair|wood
coatRack|Coat rack|60|40|180|shelf|metal
wallHooks|Wall hooks|80|12|20|shelf|wood|150
hallCloset|Hall closet|120|50|220|cabinet|white
shoeRack|Shoe rack|80|30|90|shelf|dark
shoeBench|Shoe bench|100|35|50|table|wood
wallShelf|Wall shelf|80|22|20|shelf|wood|140
consoleTable|Console table|110|35|80|table|wood
deskL|Corner desk|160|140|75|table|white
deskStanding|Standing desk|140|70|110|table|dark
chairMesh|Mesh chair|60|60|105|chair|dark
chairExec|Executive chair|65|65|115|chair|dark
officeSet|Office desk set|240|70|75|table|white
meetingTable|Meeting table|260|110|75|table|wood
filingCab|Filing cabinet|45|60|130|cabinet|metal
exBike|Exercise bike|50|110|120|appliance|dark
treadmill|Treadmill|85|180|140|appliance|dark
weightBench|Weight bench|55|140|45|bed|dark
casinoTable|Casino table|260|130|85|table|green
slot|Slot machine|60|60|180|appliance|red
salonChair|Salon chair|65|65|100|chair|pink
salonWash|Hair wash unit|60|80|100|sink|white
reception|Reception desk|200|70|110|counter|white
books|Books|25|20|25|box|red|75
stackBooks|Stack of books|22|28|20|box|beige|75
baskets|Woven baskets|50|50|45|round|wood
candles|Candle tray|45|20|12|table|dark|75
mossWall|Moss wall|120|5|140|box|green|60
painting|Wall painting|90|4|70|screen|gray|130
wallArt|Metal wall art|80|4|80|screen|metal|130
sculpture|Sculpture|30|30|90|lamp|dark
storageBox|Storage box|35|28|25|box|beige
vase|Vase with flowers|25|25|80|round|green
wallPlates|Wall plates|90|5|90|screen|yellow|130
lantern|Lantern|30|30|60|lamp|wood
planterBox|Planter box|90|25|50|box|wood
pampas|Pampas vase|25|25|100|round|beige
roses|Roses in a pot|30|30|40|round|red
slippers|Slippers|25|28|8|box|red
cushion|Floor cushion|50|50|10|table|beige
throwBlanket|Throw blanket|60|40|3|rug|beige
basket|Basket|35|30|40|round|metal
mirrorFlower|Flower mirror|35|5|50|mirror|wood|100
tpHolder|Toilet paper holder|20|12|20|box|dark|60
fruitBowl|Fruit bowl|30|30|15|round|green|75
ceilingLight|Ceiling light|40|40|10|lamp|white|250
wallLamp|Wall lamp|20|20|30|lamp|metal|150
socket|Socket|8|3|8|box|white|30
switch|Light switch|8|3|8|box|white|110
robotVac|Robot vacuum|35|35|10|round|dark
printer|Printer|40|35|30|appliance|white|75
computer|Desktop computer|50|20|45|screen|dark|75
laptop|Laptop|35|25|2|screen|metal|75
tv|TV on the wall|120|8|70|screen|dark|90
speaker|Floor speaker|25|25|90|box|dark
soundbar|Soundbar|90|10|8|screen|dark|40
ac|Air conditioner|90|20|30|appliance|white|210
radiator|Radiator|80|10|60|appliance|white
fan|Standing fan|40|40|120|lamp|white
humidifier|Humidifier|25|25|40|round|white
curtain|Curtains|160|12|240|shelf|beige
blinds|Roller blinds|120|6|150|shelf|white|60
rugRound|Round rug|160|160|1|rug|beige
runner|Runner rug|70|240|1|rug|blue
rugLarge|Large rug|300|200|1|rug|gray
plantBig|Large plant|70|70|170|tree|plant
cactus|Cactus|30|30|60|plant|green
fern|Fern|50|50|90|plant|plant
hangingPlant|Hanging plant|30|30|50|plant|plant|180
bonsai|Bonsai|35|35|45|plant|plant|75
man|Standing man|50|30|175|person|fabric
woman|Standing woman|45|30|165|person|pink
child|Child|35|25|120|person|blue
piano|Upright piano|150|60|120|cabinet|dark
grandPiano|Grand piano|150|180|100|table|dark
drums|Drum kit|120|120|100|round|red
yogaMat|Yoga mat|60|180|1|rug|green
dumbbells|Dumbbell rack|80|30|60|shelf|dark
pingPong|Ping-pong table|275|152|76|table|blue
punchBag|Punching bag|40|40|150|round|red
xmasTree|Christmas tree|90|90|210|tree|green
gifts|Gift boxes|50|40|30|box|red
wreath|Wreath|45|4|45|round|green|150
pumpkin|Pumpkin|30|30|28|round|orange
dogBed|Dog bed|70|50|20|round|beige
catTree|Cat tree|50|50|150|column|beige
dog|Dog|25|60|50|pet|wood
cat|Cat|20|40|25|pet|gray
aquarium|Aquarium|100|40|50|box|blue|75
tree|Tree|150|150|450|tree|plant
palm|Palm tree|120|120|500|tree|green
pine|Pine tree|130|130|600|tree|dark
bush|Bush|80|80|90|tree|plant
hedge|Hedge|200|50|120|box|plant
bench|Garden bench|140|45|45|table|wood
sunLounger|Sun lounger|65|190|35|bed|white
gardenTable|Garden table|150|90|74|table|metal
gardenChair|Garden chair|55|55|85|chair|metal
parasol|Parasol|250|250|250|round|beige
bbq|BBQ grill|90|55|95|appliance|dark
firepit|Fire pit|90|90|40|round|dark
pool|Swimming pool|800|500|30|pool|blue
poolSmall|Plunge pool|500|350|30|pool|blue
lawn|Grass lawn|500|500|2|ground|grass
grassStrip|Grass strip|100|500|2|ground|grass
pavingPath|Paving block path|120|500|4|ground|paving
pavingArea|Paving block area|400|400|4|ground|paving
carPorch|Car porch (paving)|550|600|4|ground|paving
gravelPath|Gravel path|100|500|3|ground|gravel
steppingStones|Stepping stones|60|350|3|stones|gray
sedan|Sedan|180|470|145|car|white
hatchback|Hatchback|170|400|150|car|red
mpv|MPV (7-seater)|185|490|180|car|gray
suv|SUV|190|480|175|car|dark
sportsCar|Sports car|195|450|120|car|yellow
pickup|Pickup truck|190|530|185|car|blue
vanCar|Van|190|520|200|car|white
motorcycle|Motorcycle|80|210|110|moto|dark
scooter|Scooter|70|180|110|moto|red
bicycle|Bicycle|60|175|100|moto|green
treeSmall|Small tree|100|100|300|tree|green
frangipani|Frangipani tree|180|180|350|tree|plant
jacuzzi|Hot tub|200|200|90|round|white
pond|Pond|200|150|2|round|blue
fountain|Fountain|100|100|120|round|gray
stairsStraight|Straight stairs|100|300|270|stairs|wood
stairsWide|Wide stairs|140|320|270|stairs|white
stairsL|L-shaped stairs|200|200|270|stairs|wood
stairsSpiral|Spiral stairs|150|150|270|column|metal
arch|Arch|120|18|230|arch|white
archWide|Wide arch|200|18|240|arch|beige
partition|Partition screen|120|8|180|shelf|wood
partitionGlass|Glass partition|150|6|220|box|glass
roofGable|Gable roof|600|500|120|roof|red|250
roofFlat|Flat roof|600|500|20|roof|gray|260
column|Round column|35|35|260|column|white
columnSq|Square column|40|40|260|box|white
beanbag|Beanbag|80|80|70|round|beige
sideTable|Side table|50|50|55|round|wood
waterHeater|Water heater|80|45|45|appliance|white|175
airPurifier|Air purifier|40|30|72|appliance|white
floorAC|Floor air conditioner|50|38|180|appliance|white
ovenTower|Oven tower|60|60|210|cabinet|beige
bayCushion|Bay window cushion|52|180|55|bed|beige
shoeCabinet|Shoe cabinet|100|35|100|cabinet|white
terrace|Wooden terrace|300|200|10|terrace|deck
terraceBig|Large terrace|500|300|10|terrace|deck
fence|White fence|200|8|100|fence|white
fenceWood|Wooden fence|200|8|110|fence|wood
gate|Gate|120|8|110|fence|dark
`;
for (const row of ITEMS.trim().split("\n")) {
  const [kind, label, w, d, h, shape, tone, z] = row.split("|");
  if (FURNITURE_BY_KIND[kind]) continue;
  const def = { kind, label, w: +w, d: +d, h: +h, shape, tone, place: "free" };
  if (z) def.z = +z;
  FURNITURE.push(def);
  FURNITURE_BY_KIND[kind] = def;
}

// Category: key | label | items (space separated). The first item is used as the tile picture.
const CATS_SRC = `
armchairs|Armchairs|armchair armchairRed lounge wingChair
sofas|Sofas|sofa sofa2 sofaCorner sofaGrey
ottoman|Ottoman|pouf ottoman ottomanRound beanbag bayCushion
storage|Storage|bookshelf cubeShelf sideboard display shoeCabinet
lighting|Lighting|floorLamp arcLamp pendant tableLamp ceilingLight wallLamp
coffee|Coffee tables|coffeeTable coffeeRound coffeeNest sideTable
dining|Dining tables|diningTable diningRound diningLong
chairs|Chairs|diningChair chairCane chairModern stool
hanging|Hanging cabinets|wallCab60 wallCab90 hood
cabinets|Cabinets|base60 base120 counter cornerCab
sets|Sets|kitchenRow kitchenSmall counter
appliances|Appliances|stove fridge dishwasher oven ovenTower washer hob
kitchenware|Kitchenware|potSet cuttingBoard dishStack
small|Small appliances|toaster kettle microwave coffeeMachine
bar|Bar|barCart barCounter wineRack
islands|Islands|island islandL islandSmall
dbeds|Double beds|doubleBed kingBed queenBed
sbeds|Single beds|singleBed daybed
dressers|Dressers|dresser dresser3 vanity
stands|Stands|nightstand nightstand2 floatingStand
mirrors|Mirrors|mirrorFloor mirrorRound mirrorDress mirrorCab
wardrobes|Wardrobe|wardrobe wardrobe2 wardrobeSmall
kidbeds|Children's beds|kidBed houseBed
bunks|Bunk beds|bunk bunkHouse
toys|Toys|toyBunny toyBox toyBlocks playMat
kidstorage|Kids storage|kidShelf kidCabinet kidDesk
babybeds|Baby beds|crib cradle
toilets|Toilets|toilet toiletWall bidet
basins|Wash-basins|sink basinVanity basinDouble basinRound
baths|Baths|bathtub bathFree bathCorner
showers|Showers|shower showerLong showerCorner
bathcabs|Cabinets|bathCab mirrorCab
bathshelves|Shelvings|bathShelf bathLadder
bathacc|Accessories|soap towelRack bathMat laundryBasket tpHolder
dtables|Tables|diningTable diningRound diningLong
dchairs|Chairs|diningChair chairCane chairModern
barstools|Bar chairs|barStool barStoolBack
hangers|Hangers|coatRack wallHooks
closets|Closets and wardrobes|hallCloset wardrobe wardrobeSmall
shoes|Shoe storage|shoeRack shoeBench shoeCabinet
shelves|Shelves|wallShelf bookshelf consoleTable
desks|Desks|desk deskL deskStanding
ochairs|Office chairs|officeChair chairMesh chairExec
osets|Office sets|officeSet meetingTable filingCab
gym|Gym|exBike treadmill weightBench
casino|Casino|casinoTable slot
salon|Beauty salon|salonChair salonWash reception
decor|Decor|books stackBooks baskets candles mossWall painting wallArt sculpture storageBox vase wallPlates lantern planterBox pampas roses slippers cushion throwBlanket basket mirrorFlower fruitBowl
sockets|Sockets, switches|socket switch
household|Household appliances|washer dryer robotVac fridge waterHeater airPurifier
kappl|Kitchen appliances|fridge stove dishwasher oven ovenTower microwave hood
equipment|Equipment|printer computer laptop
av|Audio, video and TV|tv tvStand speaker soundbar
climate|Climate|ac floorAC airPurifier radiator fan humidifier waterHeater
curtains|Curtains, blinds|curtain blinds
rugs|Rugs|rug rugRound runner rugLarge
plants|Plants|plant plantBig cactus fern hangingPlant bonsai
people|People|man woman child
music|Musical instruments|piano grandPiano drums
sport|Sport|yogaMat dumbbells pingPong punchBag exBike
holidays|Holidays|xmasTree gifts wreath pumpkin
pets|Pets|dogBed catTree dog cat aquarium
trees|Trees and bushes|tree treeSmall frangipani palm pine bush hedge
vehicles|Cars and bikes|sedan hatchback mpv suv sportsCar pickup vanCar motorcycle scooter bicycle
paths|Paths and lawns|pavingPath lawn grassStrip pavingArea carPorch gravelPath steppingStones
garden|Garden furniture|bench sunLounger gardenTable gardenChair parasol bbq firepit
water|Pools and water|pool poolSmall jacuzzi pond fountain
stairs|Stairs|stairsStraight stairsWide stairsL stairsSpiral
arches|Arches|arch archWide
partitions|Partitions|partition partitionGlass
columns|Columns|column columnSq
terraces|Terraces|terrace terraceBig
fences|Fences and gates|fence fenceWood gate
`;
export const CATS = {};
for (const row of CATS_SRC.trim().split("\n")) {
  const [key, label, items] = row.split("|");
  CATS[key] = { key, label, items: items.split(" ") };
}
const merge = (key, label, keys) => (CATS[key] = { key, label, items: [...new Set(keys.flatMap((k) => CATS[k].items))] });
merge("beds", "Beds", ["dbeds", "sbeds", "kidbeds", "bunks"]);
merge("tablechairs", "Tables, chairs", ["coffee", "dining", "chairs"]);
merge("officef", "Office furniture", ["desks", "ochairs", "osets"]);
merge("kidsf", "Children's furniture", ["kidbeds", "bunks", "kidstorage", "babybeds"]);
merge("kitchenf", "Kitchen", ["cabinets", "sets", "islands", "hanging"]);
merge("bathf", "Bathroom", ["toilets", "basins", "baths", "showers"]);
merge("publicf", "Furniture for public spaces", ["gym", "casino", "salon"]);

/** Rooms tab: each room opens a list of categories (Decor opens its items directly). */
export const ROOM_TABS = [
  { key: "living", label: "Living room", pic: "sofa", cats: ["armchairs", "sofas", "ottoman", "storage", "lighting", "coffee", "dining", "chairs"] },
  { key: "kitchen", label: "Kitchen", pic: "counter", cats: ["hanging", "cabinets", "sets", "appliances", "kitchenware", "small", "bar", "islands"] },
  { key: "bedroom", label: "Bedroom", pic: "doubleBed", cats: ["dbeds", "sbeds", "dressers", "stands", "lighting", "mirrors", "wardrobes"] },
  { key: "kids", label: "Kids room", pic: "bunk", cats: ["kidbeds", "bunks", "toys", "kidstorage", "babybeds"] },
  { key: "bathroom", label: "Bathroom", pic: "bathtub", cats: ["toilets", "basins", "baths", "showers", "bathcabs", "bathshelves", "bathacc"] },
  { key: "dining", label: "Dining room", pic: "diningTable", cats: ["dtables", "dchairs", "bar", "barstools"] },
  { key: "hallway", label: "Hallway", pic: "coatRack", cats: ["hangers", "closets", "dressers", "shoes", "shelves"] },
  { key: "office", label: "Office", pic: "desk", cats: ["desks", "ochairs", "osets"] },
  { key: "public", label: "Public space", pic: "exBike", cats: ["gym", "casino", "salon"] },
  { key: "decorRoom", label: "Decor", pic: "vase", cat: "decor" },
];

/** Categories tab. */
export const CATEGORY_GROUPS = [
  { label: "Furniture", cats: ["armchairs", "sofas", "ottoman", "beds", "storage", "tablechairs", "officef", "kidsf", "kitchenf", "bathf", "publicf"] },
  { label: "Electrical appliances", cats: ["lighting", "sockets", "household", "kappl", "equipment", "av", "climate"] },
  { label: "Misc", cats: ["decor", "curtains", "rugs", "kitchenware", "plants", "people", "music", "sport", "holidays", "pets"] },
];

export const OUTDOOR_CATS = ["water", "paths", "vehicles", "trees", "plants", "garden", "terraces", "fences", "pets"];
export const CONSTRUCTION = [
  { key: "doors", label: "Doors", pic: "assets/icon-door.png" },
  { key: "windows", label: "Windows", pic: "assets/icon-window.png" },
  { key: "stairs", label: "Stairs", cat: "stairs", pic: "stairsStraight" },
  { key: "arches", label: "Arches", cat: "arches", pic: "arch" },
  { key: "partitions", label: "Partitions", cat: "partitions", pic: "partition" },
  { key: "columns", label: "Columns", cat: "columns", pic: "column" },
  { key: "terraces", label: "Terraces", cat: "terraces", pic: "terrace" },
  { key: "fences", label: "Fences and gates", cat: "fences", pic: "fence" },
];
export const DOOR_STYLES = [["Single door", 90], ["Narrow door", 80], ["Double door", 160], ["Sliding door", 180], ["Garage door", 240]];
export const WINDOW_STYLES = [["Small window", 80], ["Standard window", 140], ["Wide window", 200], ["Panoramic window", 300]];
export const TONES = ["fabric", "wood", "white", "metal", "plant", "rug", "dark", "red", "yellow", "green", "blue", "pink", "beige", "gray", "orange"];

export const searchItems = (q) => {
  const s = q.trim().toLowerCase();
  return s ? FURNITURE.filter((f) => f.label.toLowerCase().includes(s) || f.kind.toLowerCase().includes(s)).map((f) => f.kind) : [];
};

/* ---------- user-made items (My Items) ---------- */
const MY_KEY = "floorly:myitems";
export const myItems = () => FURNITURE.filter((f) => f.kind.startsWith("my_"));
export function addMyItem({ label, w, d, h, shape, tone }) {
  const def = { kind: "my_" + Date.now().toString(36), label: label || "My item", w, d, h, shape, tone, place: "free" };
  FURNITURE.push(def); FURNITURE_BY_KIND[def.kind] = def; saveMyItems();
  return def;
}
export function removeMyItem(kind) {
  const i = FURNITURE.findIndex((f) => f.kind === kind);
  if (i >= 0) FURNITURE.splice(i, 1);
  saveMyItems();
}
function saveMyItems() { try { localStorage.setItem(MY_KEY, JSON.stringify(myItems())); } catch { /* storage full */ } }
try {
  for (const def of JSON.parse(localStorage.getItem(MY_KEY) || "[]")) if (!FURNITURE_BY_KIND[def.kind]) { FURNITURE.push(def); FURNITURE_BY_KIND[def.kind] = def; }
} catch { /* ignore */ }
