const mongoose= require("mongoose");

const connectDB = async function () {
   try {
   await mongoose.connect(process.env.MONGO_URI);
   console.log("connected to Data Base");
   } catch (error) {
    console.log('Database connection error:',error);
   }
} 

module.exports= connectDB;
