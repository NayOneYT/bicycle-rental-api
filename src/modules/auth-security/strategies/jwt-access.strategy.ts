import { Injectable } from "@nestjs/common"
import { PassportStrategy } from "@nestjs/passport"
import { ExtractJwt, Strategy } from "passport-jwt"

import { appConfig } from "@/shared/app.config.js"

import { JwtAccessPayload, JwtAccessRequestUser } from "../auth-security.types.js"

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(Strategy, "jwt-access") {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: appConfig.jwt.access.secret
    })
  }

  validate(payload: JwtAccessPayload): JwtAccessRequestUser {
    return { id: payload.userId, role: payload.role }
  }
}
