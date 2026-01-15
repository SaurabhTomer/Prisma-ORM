import dotenv from 'dotenv'
dotenv.config();
import pkg from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const { PrismaClient } = pkg;
const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function createUser() {
  const random = Math.floor(Math.random() * 10000);
  const user = await prisma.user.create({
    data: {
       username: `saurabh_${random}`,
      password: "121212",
      age: 21,
    },
  });

  console.log(user);
}

createUser()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
