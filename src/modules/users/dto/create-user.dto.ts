import { IsUsername, IsEmail, IsPassword } from "@/shared/decorators/index.js"
import { IsEnum } from "class-validator"
import { UserRole } from "@/database/entities/user.entity.js"

export class CreateUserDto {
  @IsUsername()
  username: string

  @IsEmail()
  email: string

  @IsPassword()
  password: string

  @IsEnum(UserRole)
  role: UserRole
}
