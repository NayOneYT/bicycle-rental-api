import { Module } from "@nestjs/common"
import { ConfigModule, ConfigService } from "@nestjs/config"
import { APP_FILTER } from "@nestjs/core"
import { TypeOrmModule } from "@nestjs/typeorm"

import { entities } from "./database/entities/index.js"
import { AllExceptionFilter } from "./filters/all-exceptions.filter.js"
import { AuthModule } from "./modules/auth/auth.module.js"
import { BicyclesModule } from "./modules/bicycles/bicycles.module.js"
import { RentalsModule } from "./modules/rentals/rentals.module.js"
import { ReviewsModule } from "./modules/reviews/reviews.module.js"
import { UsersModule } from "./modules/users/users.module.js"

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
    }),
    AuthModule,
    UsersModule,
    BicyclesModule,
    RentalsModule,
    ReviewsModule
  ],
  providers: [{ provide: APP_FILTER, useClass: AllExceptionFilter }]
})
export class AppModule {}
