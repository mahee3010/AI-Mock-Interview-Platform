const mongoose = require("mongoose")



async function connectToDB() {

    try {
       // await mongoose.connect(process.env.MONGO_URI)
       await mongoose.connect(process.env.MONGO_URI, {
        tls: true,
        tlsAllowInvalidCertificates: true, // Ye line SSL alert 80 ko fix karegi
    });
        console.log("Connected to Database")
    }
    catch (err) {
        console.log(err)
    }
}

module.exports = connectToDB