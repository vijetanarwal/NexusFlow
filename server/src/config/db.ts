import { PrismaClient } from '@prisma/client';

// Prisma singleton — nodemon/ts-node ke baar-baar reload hone par
// naya-naya DB connection pool banne se rokta hai
const prisma = new PrismaClient();

export default prisma;