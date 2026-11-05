import { IsRefreshToken } from "../decorators/index.js"

export class RefreshDto {
  @IsRefreshToken()
  refreshToken: string
}
