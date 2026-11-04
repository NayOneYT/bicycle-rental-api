import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Bicycle } from "@/database/entities/bicycle.entity.js"

import { AuthSecurityModule } from "../auth-security/auth-security.module.js"
import { BicyclesController } from "./bicycles.controller.js"
import { BicyclesRepository } from "./bicycles.repository.js"
import { BicyclesService } from "./bicycles.service.js"

@Module({
  imports: [TypeOrmModule.forFeature([Bicycle]), AuthSecurityModule],
  controllers: [BicyclesController],
  providers: [BicyclesService, BicyclesRepository],
  exports: [BicyclesService]
})
export class BicyclesModule {}
