const mongoose=require("mongoose")

async function connectDB(){
  try{
    const options = process.env.NODE_ENV === "test"
      ? { dbName: process.env.MONGO_TEST_DB_NAME || "Instagram_test" }
      : {};

    await mongoose.connect(process.env.MONGO_URI, options);

    console.log(`DB Connected Succesfully: ${mongoose.connection.name}`);
  }

  catch(error){
    console.log("Connection Failed:",error);

  }
}

module.exports=connectDB;
