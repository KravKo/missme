import mongoose from "mongoose";

const connectDb = async()=>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/missme")
        console.log("DataBase connected successfull!")
    } catch (error) {
        console.log(`Theres some problem with the database, error: ${error}`)
    }
}


export default connectDb;