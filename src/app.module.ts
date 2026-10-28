import { Module } from "@nestjs/common"
import { ConfigModule, ConfigService } from "@nestjs/config"
import { TypeOrmModule } from "@nestjs/typeorm"
import { entities } from "./database/entities/index.js"

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.getOrThrow("DATABASE_HOST"),
        port: +config.getOrThrow("DATABASE_PORT"),
        username: config.getOrThrow("DATABASE_USERNAME"),
        password: config.getOrThrow("DATABASE_PASSWORD"),
        database: config.getOrThrow("DATABASE_NAME"),
        entities
      })
    })
  ],
  controllers: [],
  providers: []
})
export class AppModule {}
