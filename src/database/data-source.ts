import { DataSource, DataSourceOptions } from "typeorm"
import { SeederOptions } from "typeorm-extension"

import { appConfig } from "../shared/app.config.js"
import { entities } from "./entities/index.js"

const options: DataSourceOptions & SeederOptions = {
  type: "postgres",
  host: appConfig.database.host,
  port: appConfig.database.port,
  username: appConfig.database.username,
  password: appConfig.database.password,
  database: appConfig.database.name,
  entities,
  migrations: ["src/database/migrations/*.ts"],
  seeds: ["src/database/seeds/*.ts"]
}

export default new DataSource(options)
