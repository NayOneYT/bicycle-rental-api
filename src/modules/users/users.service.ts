import { Injectable } from "@nestjs/common"
import { DataSource, EntityManager } from "typeorm"

import { User } from "@/database/entities/user.entity.js"
import { AppError, AppErrorType } from "@/shared/errors/app.error.js"
import { hashPassword } from "@/shared/utils/index.js"

import { UserSessionsRepository } from "../user-sessions/user-sessions.repository.js"
import { CreateUserDto, FindUserDto, FindUsersDto, UpdateUserDto } from "./dto/index.js"
import { UsersRepository } from "./users.repository.js"

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly userSessionsRepository: UserSessionsRepository,
    private readonly dataSource: DataSource
  ) {}

  async create(dto: CreateUserDto) {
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
    if (dto.role) user.role = dto.role
    return this.usersRepository.save(user)
  }

  async findOne(dto: FindUserDto) {
    const params = Object.values(dto).filter((value) => value)
    if (params.length === 0 || params.length > 1)
      throw new AppError(AppErrorType.BadRequest, "You need to specify one query parameter")
    const user = dto.id
      ? await this.usersRepository.findById(dto.id)
      : dto.username
        ? await this.usersRepository.findByUsername(dto.username)
        : await this.usersRepository.findByEmail(dto.email!)
    if (!user) throw new AppError(AppErrorType.NotFound, "User not found")
    return user
  }

  findMany(dto: FindUsersDto) {
    return this.usersRepository.findMany(dto)
  }

  async update(id: number, dto: UpdateUserDto) {
    const values = Object.values(dto).filter((value) => value)
    if (values.length === 0) throw new AppError(AppErrorType.BadRequest, "Data for the update was not provided")
    return this.dataSource.transaction(async (manager) => {
      const user = await this.usersRepository.findById(id, manager)
      if (!user) throw new AppError(AppErrorType.NotFound, "User not found")
      const [userWithThisUsername, userWithThisEmail] = await Promise.all([
        dto.username ? this.usersRepository.findByUsername(dto.username) : null,
        dto.email ? this.usersRepository.findByEmail(dto.email) : null
      ])
      if (userWithThisUsername && id !== userWithThisUsername.id) {
        const message = "This username is taken"
        throw new AppError(AppErrorType.Conflict, message, { username: message })
      }
      if (userWithThisEmail && id !== userWithThisEmail.id) {
        const message = "This email is taken"
        throw new AppError(AppErrorType.Conflict, message, { email: message })
      }
      if (dto.username) user.username = dto.username
      if (dto.email) user.email = dto.email
      if (dto.password) {
        user.passwordHash = await hashPassword(dto.password)
        await this.userSessionsRepository.deleteAllByUserId(id, manager)
      }
      if (dto.role) user.role = dto.role
      return this.usersRepository.save(user, manager)
    })
  }

  async delete(id: number) {
    const result = await this.usersRepository.deleteById(id)
    if (!result.affected) throw new AppError(AppErrorType.NotFound, "User not found")
  }

  findById(id: number, manager?: EntityManager) {
    return this.usersRepository.findById(id, manager)
  }

  findByUsername(username: string) {
    return this.usersRepository.findByUsername(username)
  }

  findByEmail(email: string) {
    return this.usersRepository.findByEmail(email)
  }
}
