const { connectPostgres } = require('../db/sequelize');
const connectMongo = require('../db/mongo');

const connectDB = async () => {
    await connectPostgres();
    await connectMongo();
};

module.exports = connectDB;
