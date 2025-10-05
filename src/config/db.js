const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb+srv://priyanshuanand12022_db_user:SQqKkufi9ZASpROF@cluster0.tqrpxop.mongodb.net/");
    console.log("✅ Mongo Connected...");
  } catch (err) {
    console.error("❌ Mongo Connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
