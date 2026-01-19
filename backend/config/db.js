import mysql from "mysql2/promise";

export const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "@Saimuneesh2003",
  database: "bonbloc_db",
});
