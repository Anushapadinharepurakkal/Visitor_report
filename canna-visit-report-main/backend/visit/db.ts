import { SQLDatabase } from "encore.dev/storage/sqldb";

export const visitDB = new SQLDatabase("visit", {
  migrations: "./migrations",
});
