import { Injectable } from "@nestjs/common"
import { ConfigService } from "@nestjs/config"
import { JwtService, JwtSignOptions } from "@nestjs/jwt"
import bcrypt from "bcrypt"

import { User, UserRole } from "@/database/entities/user.entity.js"
import { UserSession } from "@/database/entities/user-sessions.entity.js"
import { AppError, AppErrorType } from "@/shared/errors/app.error.js"

import { JwtAccessPayload, JwtRefreshPayload } from "../auth-security/auth-security.types.js"
import { UserSessionsRepository } from "../user-sessions/user-sessions.repository.js"
import { UsersService } from "../users/users.service.js"
import { LoginDto, RegisterDto } from "./dto/index.js"

@Injectable()
export class AuthService {
  private readonly jwtRefreshSignOptions: JwtSignOptions

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    configService: ConfigService,
    private readonly userSessionsRepository: UserSessionsRepository
  ) {
    this.jwtRefreshSignOptions = {
      secret: configService.getOrThrow("JWT_REFRESH_SECRET"),
      expiresIn: "30d"
    }
  }

  register(dto: RegisterDto) {
    return this.usersService.create({
      username: dto.username,
      email: dto.email,
      password: dto.password
    })
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByUsername(dto.username)
    const isPasswordCorrect = user ? await bcrypt.compare(dto.password, user.passwordHash) : false
    if (!user || !isPasswordCorrect)
      throw new AppError(AppErrorType.Unauthorized, "User not found or incorrect password")
    return this.createNewSession(user, user.role)
  }

  async refresh(userId: number, oldRefreshToken: string) {
    const user = await this.usersService.findById(userId)
    if (!user) throw new AppError(AppErrorType.NotFound, "User not found")
    await this.userSessionsRepository.deleteByRefreshToken(oldRefreshToken)
    return this.createNewSession(user, user.role)
  }

  logout(refreshToken: string) {
    return this.userSessionsRepository.deleteByRefreshToken(refreshToken)
  }

  private async createNewSession(user: User, role: UserRole) {
    const accessPayload: JwtAccessPayload = { userId: user.id, role }
    const refreshPayload: JwtRefreshPayload = { userId: user.id }
    const accessToken = this.jwtService.sign(accessPayload)
    const refreshToken = this.jwtService.sign(refreshPayload, this.jwtRefreshSignOptions)
    const userSession = new UserSession()
    userSession.user = user
    userSession.refreshToken = refreshToken
    await this.userSessionsRepository.save(userSession)
    return { accessToken, refreshToken }
  }
}
