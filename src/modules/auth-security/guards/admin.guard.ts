import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common"
import { JwtAccessRequestUser } from "../auth-security.types.js"
import { UserRole } from "@/database/entities/user.entity.js"

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<{ user: JwtAccessRequestUser }>()
    return request.user.role === UserRole.Admin
  }
}
