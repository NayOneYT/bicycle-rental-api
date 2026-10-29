import { Injectable } from "@nestjs/common"
import { UsersRepository } from "../users/users.repository.js"
import { RegisterDto, LoginDto } from "./dto/index.js"
import { AppError, AppErrorType } from "@/shared/errors/app.error.js"
import { User, UserRole } from "@/database/entities/user.entity.js"
import { hashPassword } from "@/shared/utils/hash-password.js"
import bcrypt from "bcrypt"
import { JwtService, JwtSignOptions } from "@nestjs/jwt"
import { ConfigService } from "@nestjs/config"
import { JwtAccessPayload, JwtRefreshPayload } from "../auth-security/auth-security.types.js"
import { UserSessionsRepository } from "../user-sessions/user-sessions.repository.js"
import { UserSession } from "@/database/entities/user-sessions.entity.js"

@Injectable()
export class AuthService {
  private readonly jwtRefreshSignOptions: JwtSignOptions

  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
    configService: ConfigService,
    private readonly userSessionsRepository: UserSessionsRepository
  ) {
    this.jwtRefreshSignOptions = {
      secret: configService.getOrThrow("JWT_REFRESH_SECRET"),
      expiresIn: "30d"
    }
  }

  async register(dto: RegisterDto) {
    const [userWithThisUsername, userWithThisEmail] = await Promise.all([
      this.usersRepository.findByUsername(dto.username),
      this.usersRepository.findByEmail(dto.email)
    ])
    if (userWithThisUsername) {
      const message = "This username is taken"
      throw new AppError(AppErrorType.Conflict, message, { username: message })
    }
    if (userWithThisEmail) {
      const message = "This email is taken"
      throw new AppError(AppErrorType.Conflict, message, { email: message })
    }
    const user = new User()
    user.username = dto.username
    user.email = dto.email
    user.passwordHash = await hashPassword(dto.password)
    return this.usersRepository.save(user)
  }

  async login(dto: LoginDto) {
    const user = await this.usersRepository.findByUsername(dto.username)
    const isPasswordCorrect = user ? await bcrypt.compare(dto.password, user.passwordHash) : false
    if (!user || !isPasswordCorrect)
      throw new AppError(AppErrorType.Unauthorized, "User not found or incorrect password")
    return this.createNewSession(user.id, user.role)
  }

  async refresh(userId: number, oldRefreshToken: string) {
    const user = await this.usersRepository.findById(userId)
    if (!user) throw new AppError(AppErrorType.NotFound, "User not found")
    await this.userSessionsRepository.deleteByRefreshToken(oldRefreshToken)
    return this.createNewSession(userId, user.role)
  }

  logout(refreshToken: string) {
    this.userSessionsRepository.deleteByRefreshToken(refreshToken)
  }

  private async createNewSession(userId: number, role: UserRole) {
    const accessPayload: JwtAccessPayload = { userId, role }
    const refreshPayload: JwtRefreshPayload = { userId }
    const accessToken = this.jwtService.sign(accessPayload)
    const refreshToken = this.jwtService.sign(refreshPayload, this.jwtRefreshSignOptions)
    const userSession = new UserSession()
    userSession.userId = userId
    userSession.refreshToken = refreshToken
    await this.userSessionsRepository.save(userSession)
    return { accessToken, refreshToken }
  }
}
