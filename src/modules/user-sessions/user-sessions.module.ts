import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { UserSession } from "@/database/entities/user-sessions.entity.js"

import { UserSessionsRepository } from "./user-sessions.repository.js"

@Module({
  imports: [TypeOrmModule.forFeature([UserSession])],
  providers: [UserSessionsRepository],
  exports: [UserSessionsRepository]
})
export class UserSessionsModule {}
