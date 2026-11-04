import { Injectable } from "@nestjs/common"
import { ConfigService } from "@nestjs/config"
import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"

import { JwtAccessPayload, JwtAccessRequestUser } from "../auth-security.types.js"

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(Strategy, "jwt-access") {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow("JWT_ACCESS_SECRET")
    })
  }

  validate(payload: JwtAccessPayload): JwtAccessRequestUser {
    return { id: payload.userId, role: payload.role }
  }
}
