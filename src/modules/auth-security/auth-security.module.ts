import { Module } from "@nestjs/common"
import { PassportModule } from "@nestjs/passport"
import { UserSessionsModule } from "../user-sessions/user-sessions.module.js"
import { JwtAccessStrategy } from "./strategies/jwt-access.strategy.js"
import { JwtAccessGuard, JwtRefreshGuard, AdminGuard } from "./guards/index.js"
import { JwtRefreshStrategy } from "./strategies/jwt-refresh.strategy.js"

@Module({
  imports: [PassportModule, UserSessionsModule],
  providers: [JwtAccessStrategy, JwtAccessGuard, JwtRefreshStrategy, JwtRefreshGuard, AdminGuard],
  exports: [JwtAccessGuard, JwtRefreshGuard, AdminGuard]
})
export class AuthSecurityModule {}
