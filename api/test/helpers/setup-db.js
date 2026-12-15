import { afterAll, afterEach, beforeAll } from "vitest"

import  mongoose  from "mongoose"
import { MongoMemoryServer} from "mongodb-memory-server"

let mongoServer

beforeAll(async ()=>{
    mongoServer = await MongoMemoryServer.create()

    await mongoose.connect(mongoServer.getUri())
})

afterEach(async () =>{
    const collection = await mongoose.connection.db.collections()

    for(const collection of collections){
        await collection.deleteMAny({})
    }
})

afterAll( async () =>{
    await mongoose.disconnect()
    await mongoServer.stop()
})