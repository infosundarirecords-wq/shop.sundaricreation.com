const { PrismaClient } = require("@prisma/client");

// Reuse a single Prisma instance across the app (avoids exhausting
// MySQL connections in dev with hot-reload).
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});

module.exports = prisma;
