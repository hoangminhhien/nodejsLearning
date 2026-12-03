/**
 * Updated by trungquandev.com's author on August 17 2023
 * YouTube: https://youtube.com/@trungquandev
 * "A bit of fragrance clings to the hand that gives flowers!"
 */
// mongodb+srv://hoangminhhienth2006_db_user:p4YhZuCzdMT0WKTq@clustertest.fnhcxke.mongodb.net/
const MONGODB_URI = 'mongodb+srv://hoangminhhienth2006_db_user:p4YhZuCzdMT0WKTq@clustertest.fnhcxke.mongodb.net/'
const DATABAE_NAME = 'sample_mflix'
import { MongoClient, ServerApiVersion } from 'mongodb'

let databaseInstance = null

const mongoClientInstance = new MongoClient(MONGODB_URI, {
     serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
})

export const CONNECT_DB = async () => {
    await mongoClientInstance.connect()
    databaseInstance = mongoClientInstance.db(DATABAE_NAME)

}
export const GET_DB = () => {
    if(!databaseInstance) throw new Error('Must connect')
        return databaseInstance
}