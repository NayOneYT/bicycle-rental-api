import { Injectable } from "@nestjs/common"
import { ConfigService } from "@nestjs/config"
import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"

import { AppError, AppErrorType } from "@/shared/errors/app.error.js"

import { UserSessionsRepository } from "../../user-sessions/user-sessions.repository.js"
import { JwtRefreshPayload, JwtRefreshRequestUser } from "../auth-security.types.js"

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, "jwt-refresh") {
  constructor(
    configService: ConfigService,
    private readonly userSessionsRepository: UserSessionsRepository
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromBodyField("refreshToken"),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow("JWT_REFRESH_SECRET"),
      passReqToCallback: true
    })
  }

  async validate(req: { body: { refreshToken: string } }, payload: JwtRefreshPayload): Promise<JwtRefreshRequestUser> {
    const refreshToken = req.body.refreshToken
    const userSession = await this.userSessionsRepository.findByRefreshToken(refreshToken)
    if (!userSession) throw new AppError(AppErrorType.Unauthorized, "Invalid session")
    return { id: payload.userId }
  }
}
