const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGOURL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => { console.log("Connected to DB") })
    .catch(err => { console.log(err) });

async function main() {
    await mongoose.connect(MONGOURL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "691157431bdcc0e8e2786dfe"}));
    await Listing.insertMany(initData.data);
    console.log("Data Was initilized");
}

initDB();