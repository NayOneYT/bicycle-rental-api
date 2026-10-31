import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { User } from "@/database/entities/user.entity.js"
import { UsersRepository } from "./users.repository.js"
import { UsersController } from "./users.controller.js"
import { UsersService } from "./users.service.js"
import { AuthSecurityModule } from "../auth-security/auth-security.module.js"
import { UserSessionsModule } from "../user-sessions/user-sessions.module.js"

@Module({
  imports: [TypeOrmModule.forFeature([User]), AuthSecurityModule, UserSessionsModule],
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
  exports: [UsersRepository]
})
export class UsersModule {}
