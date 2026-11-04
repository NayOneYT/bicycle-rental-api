import { Module } from "@nestjs/common"
import { APP_FILTER } from "@nestjs/core"
import { TypeOrmModule } from "@nestjs/typeorm"

import { entities } from "./database/entities/index.js"
import { AllExceptionFilter } from "./filters/all-exceptions.filter.js"
import { AuthModule } from "./modules/auth/auth.module.js"
import { BicyclesModule } from "./modules/bicycles/bicycles.module.js"
import { RentalsModule } from "./modules/rentals/rentals.module.js"
import { ReviewsModule } from "./modules/reviews/reviews.module.js"
import { UsersModule } from "./modules/users/users.module.js"
import { appConfig } from "./shared/app.config.js"

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      host: appConfig.database.host,
      port: appConfig.database.port,
      username: appConfig.database.username,
      password: appConfig.database.password,
      database: appConfig.database.name,
      entities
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
