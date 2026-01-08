const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");


//MongoDB connection string
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
// calling main function of db
main().then(() => {
    console.log("connected to DB");
}).catch(err => {
    console.log(err);
});
//main function 
async function main () {
    await mongoose.connect( MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6954d3ed62fdd783690aeb26"
    }));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}

initDB();