import { db } from "./db";
import { users, monuments, sources, photos } from "@shared/schema";

async function seedDatabase() {
  console.log("Seeding database with heritage data...");

  // Create users
  const [admin] = await db.insert(users).values({
    username: "admin",
    password: "admin123",
    role: "admin",
  }).returning();

  const [user] = await db.insert(users).values({
    username: "heritage_lover",
    password: "user123", 
    role: "user",
  }).returning();

  // Create monuments
  const [redFort] = await db.insert(monuments).values({
    name: "Red Fort",
    alternateNames: ["Lal Qila", "Qila-e-Mubarak"],
    description: "The Red Fort, also known as Lal Qila, is a historic walled city in Delhi, India, that served as the main residence of the Mughal Emperors for nearly 200 years, until 1857. It is located in the center of Delhi and houses a number of museums. In addition to accommodating the emperors and their households, it was the ceremonial and political center of Mughal government and the setting for events critically impacting the region.",
    location: "Old Delhi",
    address: "Netaji Subhash Marg, Lal Qila, Chandni Chowk, New Delhi, Delhi 110006",
    region: "Shahjahanabad",
    era: "Mughal",
    category: "Fortress",
    coordinates: "28.6562,77.2410",
    builtYear: "1648",
    builder: "Shah Jahan",
    visitingHours: "9:30 AM - 4:30 PM (Closed on Mondays)",
    entryFee: "₹35 for Indians, ₹500 for foreigners",
    isUnescoSite: true,
  }).returning();

  const [humayunsTomb] = await db.insert(monuments).values({
    name: "Humayun's Tomb",
    alternateNames: ["Humayun ka Maqbara"],
    description: "The tomb of Mughal Emperor Humayun, built by his first wife and chief consort, Empress Bega Begum, in 1558. Designed by Persian architects, it was the first garden-tomb on the Indian subcontinent and is considered a precursor to the Taj Mahal.",
    location: "Nizamuddin East",
    address: "Nizamuddin, New Delhi, Delhi 110013",
    region: "Purana Qila",
    era: "Mughal",
    category: "Tomb",
    coordinates: "28.5933,77.2507",
    builtYear: "1558",
    builder: "Bega Begum",
    visitingHours: "6:00 AM - 6:00 PM",
    entryFee: "₹30 for Indians, ₹500 for foreigners",
    isUnescoSite: true,
  }).returning();

  const [qutubMinar] = await db.insert(monuments).values({
    name: "Qutub Minar",
    alternateNames: ["Qutb Minar"],
    description: "The Qutub Minar is a minaret and victory tower that forms part of the Qutb complex, a UNESCO World Heritage Site in the Mehrauli area of South Delhi, India. The height of Qutub Minar is 72.5 metres, making it the tallest minaret in the world built of bricks.",
    location: "Mehrauli",
    address: "Seth Sarai, Mehrauli, New Delhi, Delhi 110030",
    region: "Mehrauli",
    era: "Delhi Sultanate",
    category: "Minaret",
    coordinates: "28.5245,77.1855",
    builtYear: "1199",
    builder: "Qutb ud-Din Aibak",
    visitingHours: "7:00 AM - 5:00 PM",
    entryFee: "₹30 for Indians, ₄00 for foreigners",
    isUnescoSite: true,
  }).returning();

  // Create sources
  await db.insert(sources).values({
    monumentId: redFort.id,
    title: "Asar-us-Sanadeed",
    author: "Sir Syed Ahmad Khan",
    volume: "Volume 1",
    page: "45-52",
    year: "1847",
    urduText: "لال قلعہ شاہجہان کا بنایا ہوا ہے اور یہ دہلی کے بہترین قلعوں میں سے ایک ہے۔",
    englishTranslation: "The Red Fort was built by Shah Jahan and is one of the finest fortresses in Delhi.",
    sourceType: "book",
  });

  await db.insert(sources).values({
    monumentId: humayunsTomb.id,
    title: "Archaeological Survey of India Report",
    author: "Alexander Cunningham",
    volume: "Volume II",
    page: "78-89",
    year: "1871",
    urduText: "ہمایوں کا مقبرہ فارسی طرز تعمیر کی بہترین مثال ہے۔",
    englishTranslation: "Humayun's tomb is the finest example of Persian architectural style.",
    sourceType: "report",
  });

  // Create sample photos
  await db.insert(photos).values({
    monumentId: redFort.id,
    uploadedBy: user.id,
    filename: "red_fort_exterior.jpg",
    caption: "Beautiful view of Red Fort's main entrance",
    isVerified: true,
    isApproved: true,
    verificationCount: 5,
    reportCount: 0,
  });

  // Create pending photos for moderation
  await db.insert(photos).values({
    monumentId: humayunsTomb.id,
    uploadedBy: user.id,
    filename: "humayuns_tomb_garden.jpg",
    caption: "Morning view of the beautiful Mughal gardens",
    isVerified: false,
    isApproved: false,
    verificationCount: 0,
    reportCount: 0,
  });

  await db.insert(photos).values({
    monumentId: qutubMinar.id,
    uploadedBy: user.id,
    filename: "qutub_minar_sunset.jpg",
    caption: "Golden hour at the tallest brick minaret",
    isVerified: false,
    isApproved: false,
    verificationCount: 1,
    reportCount: 0,
  });

  console.log("Database seeded successfully with heritage data!");
}

// Run if this file is executed directly
if (require.main === module) {
  seedDatabase().catch(console.error);
}

export { seedDatabase };