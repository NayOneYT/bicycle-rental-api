import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Rental } from "@/database/entities/rental.entity.js"

import { AuthSecurityModule } from "../auth-security/auth-security.module.js"
import { BicyclesModule } from "../bicycles/bicycles.module.js"
import { UsersModule } from "../users/users.module.js"
import { RentalsController } from "./rentals.controller.js"
import { RentalsRepository } from "./rentals.repository.js"
import { RentalsService } from "./rentals.service.js"

@Module({
  imports: [TypeOrmModule.forFeature([Rental]), AuthSecurityModule, BicyclesModule, UsersModule],
  controllers: [RentalsController],
  providers: [RentalsService, RentalsRepository],
  exports: [RentalsService]
})
export class RentalsModule {}
