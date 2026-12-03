// One-off generator script for the experiences dataset. Safe to delete after use.
const fs = require("fs");
const path = require("path");

const destinations = [
  "Bangkok, Thailand",
  "Split, Croatia",
  "Kyoto, Japan",
  "Marrakech, Morocco",
  "Queenstown, New Zealand",
  "Reykjavik, Iceland",
  "Cape Town, South Africa",
  "Lisbon, Portugal",
  "Ubud, Indonesia",
  "Buenos Aires, Argentina",
  "Cairo, Egypt",
  "Barcelona, Spain",
  "Hanoi, Vietnam",
  "Santorini, Greece",
  "Banff, Canada",
  "Jaipur, India",
  "Florence, Italy",
  "Cusco, Peru",
  "Chiang Mai, Thailand",
  "Dubrovnik, Croatia",
  "Kathmandu, Nepal",
  "Tulum, Mexico",
  "Amsterdam, Netherlands",
  "Seoul, South Korea",
  "Zanzibar, Tanzania",
];

const categories = ["Adventure", "Culture", "Food", "Wellness", "Nature"];

const templates = {
  Adventure: [
    { title: "Sailing Trip Along the {city} Coast", desc: "Hoist the sails and cruise the coastline near {dest} on a guided sailing trip with stops for swimming and snorkeling." },
    { title: "Canyoning Adventure near {city}", desc: "Rappel down waterfalls and slide through natural rock chutes on this adrenaline-filled canyoning excursion near {dest}." },
    { title: "Desert Jeep Safari from {city}", desc: "Bounce over dunes and visit remote oases on a thrilling 4x4 jeep safari departing from {dest}." },
    { title: "Whitewater Rafting near {city}", desc: "Paddle through roaring rapids with an experienced guide on a half-day whitewater rafting trip near {dest}." },
    { title: "Paragliding over {city}", desc: "Soar above dramatic landscapes and take in panoramic views on a tandem paragliding flight above {dest}." },
    { title: "Rock Climbing Day Trip from {city}", desc: "Test your limits on sheer cliff faces with certified instructors on a rock climbing day trip from {dest}." },
  ],
  Culture: [
    { title: "Historic Walking Tour of {city}", desc: "Wander through centuries-old streets and landmarks with a local historian on a walking tour of {dest}." },
    { title: "Traditional Craft Workshop in {city}", desc: "Learn age-old techniques from local artisans in a hands-on craft workshop in {dest}." },
    { title: "Ancient Landmarks Tour of {city}", desc: "Explore iconic temples, ruins, and monuments on a guided heritage tour through {dest}." },
    { title: "Local Art & Museum Highlights in {city}", desc: "Discover the creative soul of {dest} with a curated tour of its best galleries and museums." },
    { title: "Evening Folklore Show in {city}", desc: "Experience live music, dance, and storytelling rooted in local tradition during an evening show in {dest}." },
    { title: "Artisan Market Tour of {city}", desc: "Browse handmade goods and meet local makers on a guided market tour through {dest}." },
  ],
  Food: [
    { title: "Street Food Tour in {city}", desc: "Taste your way through the best stalls and hidden gems on a guided street food tour in {dest}." },
    { title: "Night Market Food Crawl in {city}", desc: "Sample sizzling local favorites and sweet treats on an evening food crawl through {dest}'s night markets." },
    { title: "Cooking Class with a Local Chef in {city}", desc: "Master a regional recipe from scratch in a hands-on cooking class led by a local chef in {dest}." },
    { title: "Wine & Cheese Tasting in {city}", desc: "Sip regional wines paired with artisan cheeses on a relaxed tasting evening in {dest}." },
    { title: "Farm-to-Table Dinner Experience in {city}", desc: "Enjoy a multi-course meal made from locally sourced ingredients at a farm-to-table dinner near {dest}." },
    { title: "Coffee & Cacao Tasting Tour in {city}", desc: "Discover the origins of local coffee and cacao with tastings and a roasting demo in {dest}." },
  ],
  Wellness: [
    { title: "Sunrise Yoga Retreat in {city}", desc: "Start the day with a guided yoga session overlooking breathtaking views in {dest}." },
    { title: "Traditional Spa & Hammam in {city}", desc: "Unwind with an authentic spa ritual, steam, and massage inspired by local wellness traditions in {dest}." },
    { title: "Meditation Retreat near {city}", desc: "Reconnect with stillness on a guided half-day meditation retreat set in the hills near {dest}." },
    { title: "Hot Spring Soak in {city}", desc: "Relax tired muscles in naturally heated mineral pools on a peaceful hot spring outing in {dest}." },
    { title: "Ayurvedic Wellness Day in {city}", desc: "Indulge in a full day of Ayurvedic treatments, herbal teas, and gentle stretching in {dest}." },
    { title: "Sound Bath Healing Session in {city}", desc: "Drift into deep relaxation during a crystal bowl sound bath session held in {dest}." },
  ],
  Nature: [
    { title: "Sunrise Hike near {city}", desc: "Catch breathtaking first light over the landscape on an early-morning guided hike near {dest}." },
    { title: "Wildlife Safari near {city}", desc: "Spot native wildlife in their natural habitat on a guided safari excursion near {dest}." },
    { title: "Kayaking Through Mangroves in {city}", desc: "Glide silently through lush mangrove channels on a guided kayaking tour in {dest}." },
    { title: "National Park Day Trip from {city}", desc: "Explore dramatic trails, viewpoints, and wildlife on a full-day excursion to the national park near {dest}." },
    { title: "Birdwatching Tour in {city}", desc: "Spot rare and migratory species with an expert guide on a birdwatching outing near {dest}." },
    { title: "Waterfall Trekking near {city}", desc: "Trek through forest trails to hidden waterfalls on a scenic nature excursion near {dest}." },
  ],
};

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);

const experiences = [];
for (let i = 1; i <= 100; i++) {
  const category = categories[(i - 1) % categories.length];
  const destination = destinations[(i - 1) % destinations.length];
  const city = destination.split(",")[0];
  const options = templates[category];
  const template = options[Math.floor(rand() * options.length)];

  const title = template.title.replace(/\{city\}/g, city);
  const description = template.desc.replace(/\{dest\}/g, destination).replace(/\{city\}/g, city);

  const priceRanges = {
    Adventure: [45, 180],
    Culture: [20, 90],
    Food: [25, 120],
    Wellness: [30, 150],
    Nature: [35, 160],
  };
  const [min, max] = priceRanges[category];
  const price = Math.round(min + rand() * (max - min));
  const rating = Math.round((3.5 + rand() * 1.5) * 10) / 10;

  experiences.push({
    id: i,
    title,
    description,
    category,
    destination,
    price,
    rating,
    imageUrl: `https://picsum.photos/seed/experience-${i}/600/400`,
  });
}

const header = `import { Experience } from "@/types/experience";\n\nexport const experiences: Experience[] = `;
const body = JSON.stringify(experiences, null, 2);
const footer = ";\n";

fs.writeFileSync(
  path.join(__dirname, "..", "src", "data", "experiences.ts"),
  header + body + footer
);

console.log(`Generated ${experiences.length} experiences.`);
