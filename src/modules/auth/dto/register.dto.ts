import { IsUsername, IsEmail, IsPassword } from "@/shared/decorators/index.js"

export class RegisterDto {
  @IsUsername()
  username: string

  @IsEmail()
  email: string

  @IsPassword()
  password: string
}
