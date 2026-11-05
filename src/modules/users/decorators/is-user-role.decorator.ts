import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsEnum } from "class-validator"

import { UserRole } from "@/database/entities/user.entity.js"

export function IsUserRole() {
  return applyDecorators(ApiProperty({ example: UserRole.User, description: "Роль пользователя." }), IsEnum(UserRole))
}
