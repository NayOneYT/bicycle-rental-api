import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common"

import { UserRole } from "@/database/entities/user.entity.js"

import { JwtAccessRequestUser } from "../auth-security.types.js"

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{ user: JwtAccessRequestUser }>()
    return request.user.role === UserRole.Admin
  }
}
