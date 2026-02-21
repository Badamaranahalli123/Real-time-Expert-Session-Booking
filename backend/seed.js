require("dotenv").config();
const mongoose = require("mongoose");
const Expert = require("./models/Expert");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for Seeding");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await Expert.deleteMany();

    await Expert.insertMany([
      {
        name: "John Developer",
        category: "Developer",
        experience: 5,
        rating: 4.8,
        availableSlots: [
          {
            date: "2026-02-22",
            slots: ["10:00 AM", "11:00 AM", "2:00 PM"]
          }
        ]
      },
      {
        name: "Sarah Designer",
        category: "Designer",
        experience: 7,
        rating: 4.6,
        availableSlots: [
          {
            date: "2026-02-22",
            slots: ["1:00 PM", "3:00 PM"]
          }
        ]
      }
    ]);

    console.log("Seeded Successfully ✅");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

connectDB().then(seedData);