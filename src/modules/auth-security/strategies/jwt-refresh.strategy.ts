import { Injectable } from "@nestjs/common"
import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"

import { appConfig } from "@/shared/app.config.js"
import { AppError, AppErrorType } from "@/shared/errors/app.error.js"

import { UserSessionsRepository } from "../../user-sessions/user-sessions.repository.js"
import { JwtRefreshPayload, JwtRefreshRequestUser } from "../auth-security.types.js"

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, "jwt-refresh") {
  constructor(private readonly userSessionsRepository: UserSessionsRepository) {
    super({
      jwtFromRequest: ExtractJwt.fromBodyField("refreshToken"),
      ignoreExpiration: false,
      secretOrKey: appConfig.jwt.refresh.secret,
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
