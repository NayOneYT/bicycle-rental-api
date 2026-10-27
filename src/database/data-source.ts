import { DataSource } from "typeorm"
import "dotenv/config"
import { entities } from "./entities/index.js"

export default new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities,
  migrations: ["migrations/*.ts"]
})
