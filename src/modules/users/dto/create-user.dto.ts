import { IsOptional } from "class-validator"

import { UserRole } from "@/database/entities/user.entity.js"
import { IsEmail, IsPassword, IsUsername } from "@/shared/decorators/index.js"

import { IsUserRole } from "../decorators/index.js"

export class CreateUserDto {
  @IsUsername()
  username: string

  @IsEmail()
  email: string

  @IsPassword()
  password: string

  @IsOptional()
  @IsUserRole()
  role?: UserRole
}
