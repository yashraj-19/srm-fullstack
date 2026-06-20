const { MongoClient } = require('mongodb');
let db;

const connectToDatabase = async () => {
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  db = client.db();
  console.log('Connected to MongoDB');
};

const getDb = () => db;

module.exports = { connectToDatabase, getDb };