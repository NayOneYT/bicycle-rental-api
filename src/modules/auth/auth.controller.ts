import { Body, Controller, HttpCode, HttpStatus, Post, Req, UseGuards } from "@nestjs/common"

import { JwtRefreshRequestUser } from "../auth-security/auth-security.types.js"
import { JwtRefreshGuard } from "../auth-security/guards/jwt-refresh.guard.js"
import { AuthService } from "./auth.service.js"
import { LoginDto, LogoutDto, RefreshDto, RegisterDto } from "./dto/index.js"

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  async register(@Body() dto: RegisterDto) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...user } = await this.authService.register(dto)
    return { user }
  }

  @HttpCode(HttpStatus.OK)
  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto)
  }

  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.OK)
  @Post("refresh")
  refresh(@Req() req: { user: JwtRefreshRequestUser }, @Body() dto: RefreshDto) {
    return this.authService.refresh(req.user.id, dto.refreshToken)
  }

  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Post("logout")
  async logout(@Body() dto: LogoutDto) {
    await this.authService.logout(dto.refreshToken)
  }
}
