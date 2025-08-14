import { SQLDatabase } from "encore.dev/storage/sqldb";

export const shopDB = new SQLDatabase("shop", {
  migrations: "./migrations",
});
