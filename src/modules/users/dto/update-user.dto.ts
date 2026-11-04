import { IsEnum, IsOptional } from "class-validator"

import { UserRole } from "@/database/entities/user.entity.js"
import { IsEmail, IsPassword, IsUsername } from "@/shared/decorators/index.js"

export class UpdateUserDto {
  @IsOptional()
  @IsUsername()
  username?: string

  @IsOptional()
  @IsEmail()
  email?: string

  @IsOptional()
  @IsPassword()
  password?: string

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole
}
