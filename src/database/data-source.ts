import "dotenv/config"

import { DataSource, DataSourceOptions } from "typeorm"
import { SeederOptions } from "typeorm-extension"

import { entities } from "./entities/index.js"

const options: DataSourceOptions & SeederOptions = {
  type: "postgres",
  host: process.env.DATABASE_HOST,
  port: +!process.env.DATABASE_PORT,
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities,
  migrations: ["src/database/migrations/*.ts"],
  seeds: ["src/database/seeds/*.ts"]
}

export default new DataSource(options)
