import { Module } from "@nestjs/common"
import { JwtModule } from "@nestjs/jwt"

import { appConfig } from "@/shared/app.config.js"

import { AuthSecurityModule } from "../auth-security/auth-security.module.js"
import { UserSessionsModule } from "../user-sessions/user-sessions.module.js"
import { UsersModule } from "../users/users.module.js"
import { AuthController } from "./auth.controller.js"
import { AuthService } from "./auth.service.js"

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      secret: appConfig.jwt.access.secret,
      signOptions: { expiresIn: appConfig.jwt.access.ttlSec }
    }),
    UserSessionsModule,
    AuthSecurityModule
  ],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
