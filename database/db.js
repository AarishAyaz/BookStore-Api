const mongoose = require('mongoose')

const connectToDb = async ()=>{
    try{
        await mongoose.connect('mongodb+srv://aarishk623_db_user:aarish@cluster0.vwxvlt6.mongodb.net/')
        console.log("MongoDB is connected successfully!")
    }
    catch(error){
        console.log("failed to connect to database", error)
    }
}
module.exports= connectToDb;