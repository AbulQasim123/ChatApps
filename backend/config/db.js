const mongoose = require('mongoose');
async function connectMongoDB(url) {
    try {
        await mongoose.connect(url)
        console.log('Connected to MongoDB');
    } catch (error) {
        console.log(`Error connecting to MongoDB ${error.message}`)
    }
}
module.exports = { connectMongoDB }