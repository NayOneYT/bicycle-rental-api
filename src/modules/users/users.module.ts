import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { User } from "@/database/entities/user.entity.js"

import { AuthSecurityModule } from "../auth-security/auth-security.module.js"
import { UserSessionsModule } from "../user-sessions/user-sessions.module.js"
import { UsersController } from "./users.controller.js"
import { UsersRepository } from "./users.repository.js"
import { UsersService } from "./users.service.js"

@Module({
  imports: [TypeOrmModule.forFeature([User]), AuthSecurityModule, UserSessionsModule],
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
  exports: [UsersService]
})
export class UsersModule {}
