import { Body, Controller, HttpCode, HttpStatus, Post, Req, UseGuards } from "@nestjs/common"
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from "@nestjs/swagger"

import { ApiUnauthorizedError, ApiValidationError } from "@/shared/decorators/index.js"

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
  @ApiCreatedResponse({
    description: "Регистрация прошла успешно",
    example: {
      user: {
        id: 2,
        username: "username",
        email: "email@example.com",
        role: "User"
      }
    }
  })
  @ApiValidationError()
  @ApiConflictResponse({
    description: "Указан занятый username",
    example: {
      statusCode: 409,
      error: "Conflict",
      message: "This username is taken",
      details: {
        username: "This username is taken"
      },
      path: "/api/auth/register",
      timestamp: "2026-11-05T18:59:10.981Z"
    }
  })
  @ApiConflictResponse({
    description: "Указан занятый email",
    example: {
      statusCode: 409,
      error: "Conflict",
      message: "This email is taken",
      details: {
        email: "This email is taken"
      },
      path: "/api/auth/register",
      timestamp: "2026-11-05T18:59:18.153Z"
    }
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
  @ApiOkResponse({
    description: "Успешный вход",
    example: {
      accessToken:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsInJvbGUiOiJVc2VyIiwiaWF0IjoxNzkzOTA1NTI3LCJleHAiOjE3OTM5MDU4Mjd9.yklyU_LpIp_sN6PBi4d_th7YDydw2DMTXqSKgK7tCSE",
      refreshToken:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsImlhdCI6MTc5MzkwNTUyNywiZXhwIjoxNzk2NDk3NTI3fQ.0mZjLtA__LchvVTTcfZvfpgDNJ9cIRythebWBHO-ESU"
    }
  })
  @ApiUnauthorizedError()
  @ApiValidationError()
  @HttpCode(HttpStatus.OK)
  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto)
  }

  @ApiOperation({
    summary: "(Пользователи) Обновить токены",
    description: "Выполняет обновление access- и refresh-токенов пользователя, если передан валидный refresh-токен."
  })
  @ApiOkResponse({
    description: "Токены успешно обновлены",
    example: {
      accessToken:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsInJvbGUiOiJVc2VyIiwiaWF0IjoxNzkzOTA1NTI3LCJleHAiOjE3OTM5MDU4Mjd9.yklyU_LpIp_sN6PBi4d_th7YDydw2DMTXqSKgK7tCSE",
      refreshToken:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsImlhdCI6MTc5MzkwNTUyNywiZXhwIjoxNzk2NDk3NTI3fQ.0mZjLtA__LchvVTTcfZvfpgDNJ9cIRythebWBHO-ESU"
    }
  })
  @ApiUnauthorizedError()
  @ApiValidationError()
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
  @ApiNoContentResponse({ description: "Успешный выход" })
  @ApiUnauthorizedError()
  @ApiValidationError()
  @UseGuards(JwtRefreshGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Post("logout")
  async logout(@Body() dto: LogoutDto) {
    await this.authService.logout(dto.refreshToken)
  }
}
