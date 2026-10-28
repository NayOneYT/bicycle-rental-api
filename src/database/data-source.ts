import { DataSource } from "typeorm"
import "dotenv/config"
import { entities } from "./entities/index.js"

export default new DataSource({
  type: "postgres",
  host: "localhost", // hardcode host because migrations are runs locally
  port: +!process.env.DATABASE_PORT,
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities,
  migrations: ["src/database/migrations/*.ts"]
})
