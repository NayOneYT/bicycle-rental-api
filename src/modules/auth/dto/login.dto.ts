import { IsPassword, IsUsername } from "@/shared/decorators/index.js"

export class LoginDto {
  @IsUsername()
  username: string

  @IsPassword()
  password: string
}
