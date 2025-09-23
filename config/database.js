const mongoose = require("mongoose");

// Connect to MongoDB using connection string from env variable
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DB_STRING, {
      dbName: "sns",
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

// Export the function so it can be used in our app
module.exports = connectDB;
