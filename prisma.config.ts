import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";
import "dotenv/config";
import { definePrismaConfig } from "prisma/config";

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      // Migrations need a direct connection, not the pooled one the app uses.
      connection: process.env.DATABASE_URL_UNPOOLED,
    },
  }),
});
