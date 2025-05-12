const { MongoClient } = require('mongodb');

// Replace <db_password> with your actual password
const uri = "mongodb+srv://hadi:hadidb@cluster0.uo4bevc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

async function testConnection() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('Connected successfully to MongoDB');
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
  } finally {
    await client.close();
  }
}

testConnection(); 