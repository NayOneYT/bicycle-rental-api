import { Module } from "@nestjs/common"
import { ConfigService } from "@nestjs/config"
import { JwtModule } from "@nestjs/jwt"

import { AuthSecurityModule } from "../auth-security/auth-security.module.js"
import { UserSessionsModule } from "../user-sessions/user-sessions.module.js"
import { UsersModule } from "../users/users.module.js"
import { AuthController } from "./auth.controller.js"
import { AuthService } from "./auth.service.js"

@Module({
  imports: [
    UsersModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow("JWT_ACCESS_SECRET"),
        signOptions: { expiresIn: "5m" }
      })
    }),
    UserSessionsModule,
    AuthSecurityModule
  ],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
