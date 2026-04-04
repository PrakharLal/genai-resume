const mongoose=require('mongoose');



async function connectToDb() {
    
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Database Succesfully")
    }
    catch(err){
        console.log("Error connecting to Database",err)
    }   
}
module.exports=connectToDb;