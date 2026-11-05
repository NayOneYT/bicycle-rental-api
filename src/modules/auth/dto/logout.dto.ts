import { IsRefreshToken } from "../decorators/index.js"

export class LogoutDto {
  @IsRefreshToken()
  refreshToken: string
}
