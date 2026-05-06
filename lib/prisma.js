import "dotenv/config"
import { PrismaMariaDb} from "@prisma/adapter-mariadb" 
import { PrismaClient } from '../generated/prisma/client.ts'

const adapter = new PrismaMariaDb({
    host: 'localhost',
    user: 'root',
    password: '220804Ht',
    database: 'tiket_bola'
})


export const prisma = new PrismaClient({adapter})
//export {prisma}