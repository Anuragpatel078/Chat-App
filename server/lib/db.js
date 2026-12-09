import mongoose from "mongoose"

//function to connect to the mongodb database
export const connectDB=async ()=>{
 try{
  const mongoUri = process.env.MONGODB_URI?.trim()
  if (!mongoUri) {
   throw new Error("MONGODB_URI is not configured")
  }
  if (!/^mongodb(\+srv)?:\/\//.test(mongoUri)) {
   throw new Error("MONGODB_URI must start with mongodb:// or mongodb+srv://")
  }

  mongoose.connection.on("connected",()=>console.log("database Connected"))
  await mongoose.connect(mongoUri)
 }
 catch(error){
  console.error(`Database connection failed: ${error.message}`)
 }
}