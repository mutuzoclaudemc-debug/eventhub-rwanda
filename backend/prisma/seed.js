const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding EventHub Rwanda database...");

  const adminPassword = await bcrypt.hash("admin2026", 12);
  const admin = await prisma.user.upsert({
    where:  { email: "admin@eventhub.rw" },
    update: {},
    create: {
      email:      "admin@eventhub.rw",
      password:   adminPassword,
      name:       "EventHub Admin",
      role:       "ADMIN",
      isVerified: true,
      isActive:   true,
    }
  });
  console.log("✅ Admin created:", admin.email);

  const orgPassword = await bcrypt.hash("ireme2026", 12);
  const organiser = await prisma.user.upsert({
    where:  { email: "organiser@ireme.rw" },
    update: {},
    create: {
      email:      "organiser@ireme.rw",
      password:   orgPassword,
      name:       "Ireme Cloud Ltd.",
      role:       "ORGANISER",
      isVerified: true,
      isActive:   true,
      organiserProfile: {
        create: {
          orgName:     "Ireme Cloud Ltd.",
          description: "Rwanda's leading technology and events company.",
          website:     "https://iremecloud.com",
          plan:        "PROFESSIONAL",
          feeRate:     0.025,
          isApproved:  true,
          isSuspended: false,
        }
      }
    }
  });
  console.log("✅ Organiser created:", organiser.email);

  const orgProfile = await prisma.organiserProfile.findUnique({
    where: { userId: organiser.id }
  });

  const venues = [
    { name:"Kigali Convention Centre", location:"KG 2 Roundabout", city:"Kigali", capacity:2600,  pricePerDay:5000000,  rating:4.9, reviewCount:124, image:"🏛️", tags:["Conferences","Galas","Exhibitions"],      amenities:["Full AV","4G Wi-Fi","Catering","Parking","AC","Breakout Rooms"], description:"Kigali's premier convention facility." },
    { name:"BK Arena",                 location:"Gacuriro",         city:"Kigali", capacity:10000, pricePerDay:8000000,  rating:4.8, reviewCount:87,  image:"🏟️", tags:["Sports","Concerts","Mega Events"],        amenities:["Jumbotron","VIP Lounges","Food Court","Full Security"],          description:"The crown jewel of Rwandan sports and entertainment." },
    { name:"Radisson Blu Hotel",       location:"KG 2 Ave",         city:"Kigali", capacity:800,   pricePerDay:3500000,  rating:4.7, reviewCount:203, image:"🏨", tags:["Corporate","Weddings","Dinners"],         amenities:["AV System","Wi-Fi","Full Catering","Valet","Pool"],              description:"Five-star elegance in the heart of Kigali." },
    { name:"Kigali Serena Hotel",      location:"KN 3 Ave",         city:"Kigali", capacity:600,   pricePerDay:3000000,  rating:4.8, reviewCount:176, image:"🌟", tags:["Conferences","Weddings","Retreats"],      amenities:["Conference Tech","Wi-Fi","Catering","Spa","Gym","Gardens"],      description:"Iconic luxury property with lush gardens." },
    { name:"Nyandungu Eco Park",       location:"Gasabo District",  city:"Kigali", capacity:3000,  pricePerDay:1500000,  rating:4.6, reviewCount:52,  image:"🌿", tags:["Festivals","Outdoor","Cultural"],         amenities:["Outdoor Stage","Ample Parking","Security","Green Space"],        description:"Kigali's breathtaking eco-park." },
    { name:"Amahoro National Stadium", location:"Remera",           city:"Kigali", capacity:26000, pricePerDay:10000000, rating:4.5, reviewCount:68,  image:"⚽", tags:["Sports","Concerts","Mega Events"],        amenities:["Full AV","Security","Large Parking","Media Center"],             description:"Rwanda's iconic national stadium." },
  ];

  for (const venue of venues) {
    await prisma.venue.upsert({
      where:  { name: venue.name },
      update: {},
      create: { ...venue, isActive: true }
    });
  }
  console.log("✅ Venues seeded");

  const events = [
    {
      title:"Kigali Tech Summit 2026", slug:"kigali-tech-summit-2026",
      description:"East Africa's biggest tech gathering.",
      category:"Conference", date:new Date("2026-04-15T09:00:00"),
      venue:"Kigali Convention Centre", image:"🏛️", color:"#00E676",
      status:"PUBLISHED", isHot:true, capacity:500, soldCount:450,
      tags:["Technology","Business","Networking"],
      tiers:[
        { name:"General", price:25000, capacity:400, description:"General admission", perks:["Event access","Lunch"] },
        { name:"VIP",     price:75000, capacity:100, description:"VIP experience",    perks:["Front seating","Lunch","Networking dinner"] },
      ]
    },
    {
      title:"Giants of Africa Basketball", slug:"giants-of-africa-2026",
      description:"The next generation of African basketball stars.",
      category:"Sports", date:new Date("2026-05-03T19:00:00"),
      venue:"BK Arena", image:"🏀", color:"#448AFF",
      status:"PUBLISHED", isHot:true, capacity:2000, soldCount:1200,
      tags:["Sports","Basketball","Live"],
      tiers:[
        { name:"General", price:15000, capacity:1500, description:"General seating",  perks:["Event access"] },
        { name:"VIP",     price:50000, capacity:500,  description:"VIP courtside",    perks:["Courtside seats","Lounge access"] },
      ]
    },
    {
      title:"Kigali Jazz Festival", slug:"kigali-jazz-festival-2026",
      description:"Three nights of world-class jazz under the stars.",
      category:"Music", date:new Date("2026-07-05T17:00:00"),
      venue:"Nyandungu Eco Park", image:"🎷", color:"#00BCD4",
      status:"PUBLISHED", isHot:true, capacity:600, soldCount:350,
      tags:["Music","Jazz","Outdoor"],
      tiers:[
        { name:"General", price:20000, capacity:500, description:"General standing", perks:["3-day access"] },
        { name:"VIP",     price:60000, capacity:100, description:"VIP experience",   perks:["Reserved table","Champagne welcome"] },
      ]
    },
    {
      title:"Afro Beats Night", slug:"afro-beats-night-2026",
      description:"The biggest Afrobeats night in East Africa.",
      category:"Music", date:new Date("2026-08-15T20:00:00"),
      venue:"BK Arena", image:"🎵", color:"#FF4081",
      status:"PUBLISHED", isHot:true, capacity:4000, soldCount:2800,
      tags:["Music","Afrobeats","Nightlife"],
      tiers:[
        { name:"General", price:30000, capacity:3000, description:"General access", perks:["Concert access"] },
        { name:"VIP",     price:80000, capacity:800,  description:"VIP standing",   perks:["VIP area","Premium bar"] },
      ]
    },
  ];

  for (const event of events) {
    const { tiers, ...eventData } = event;
    await prisma.event.upsert({
      where:  { slug: event.slug },
      update: {},
      create: {
        ...eventData,
        organiserId: orgProfile.id,
        ticketTiers: { create: tiers }
      }
    });
  }
  console.log("✅ Events seeded");

  console.log("\n🎉 Database seeded successfully!");
  console.log("Admin:     admin@eventhub.rw  / admin2026");
  console.log("Organiser: organiser@ireme.rw / ireme2026");
}

main()
  .catch((err) => { console.error("❌ Seed failed:", err); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });