import { Bicycle } from "@/database/entities/bicycle.entity.js"
import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { BicyclesController } from "./bicycles.controller.js"
import { BicyclesService } from "./bicycles.service.js"
import { BicyclesRepository } from "./bicycles.repository.js"
import { AuthSecurityModule } from "../auth-security/auth-security.module.js"

@Module({
  imports: [TypeOrmModule.forFeature([Bicycle]), AuthSecurityModule],
  controllers: [BicyclesController],
  providers: [BicyclesService, BicyclesRepository],
  exports: [BicyclesService]
})
export class BicyclesModule {}
