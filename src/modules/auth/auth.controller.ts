import { Body, Controller, HttpCode, HttpStatus, Post, Req, UseGuards } from "@nestjs/common"
import { ApiOperation, ApiTags } from "@nestjs/swagger"

import { JwtRefreshRequestUser } from "../auth-security/auth-security.types.js"
import { JwtRefreshGuard } from "../auth-security/guards/jwt-refresh.guard.js"
import { discardThePassword } from "../users/user.mapper.js"
import { AuthService } from "./auth.service.js"
import { LoginDto, LogoutDto, RefreshDto, RegisterDto } from "./dto/index.js"

@ApiTags("Аутентификация")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({
    summary: "(Все) Зарегистрироваться",
    description: "Создает и возвращает нового пользователя в системе, если переданы незанятые username и email."
  })
  @Post("register")
  async register(@Body() dto: RegisterDto) {
    const user = discardThePassword(await this.authService.register(dto))
    return { user }
  }

  @ApiOperation({
    summary: "(Пользователи) Войти в систему",
    description:
      "Выполняет аутентификацию пользователя в системе. Если пользователь существует и пароль верный - возвращает access- и refresh-токены"
  })
  @HttpCode(HttpStatus.OK)
  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto)
  }

  @ApiOperation({
    summary: "(Пользователи) Обновить токены",
    description: "Выполняет обновление access- и refresh-токенов пользователя, если передан валидный refresh-токен."
  })
  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.OK)
  @Post("refresh")
  refresh(@Req() req: { user: JwtRefreshRequestUser }, @Body() dto: RefreshDto) {
    return this.authService.refresh(req.user.id, dto.refreshToken)
  }

  @ApiOperation({
    summary: "(Пользователи) Выйти из системы",
    description:
      "Выполняет выход пользователя из системы (серверная инвалидация refresh-токена), если передан валидный refresh-токен."
  })
  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Post("logout")
  async logout(@Body() dto: LogoutDto) {
    await this.authService.logout(dto.refreshToken)
  }
}
