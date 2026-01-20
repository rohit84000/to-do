import { MongoClient } from "mongodb";

const url = "mongodb://localhost:27017"
const dbName = "node-project"
const collectionName = "to-do"

const client = new MongoClient(url)

const connection = async()=>{
    await client.connect();
    const db = client.db(dbName)
    return db.collection(collectionName)

}

export default connection
