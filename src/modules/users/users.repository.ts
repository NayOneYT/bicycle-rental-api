import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, Repository } from "typeorm"

import { User } from "@/database/entities/user.entity.js"

import { FindUsersDto } from "./dto/index.js"

@Injectable()
export class UsersRepository {
  constructor(@InjectRepository(User) private readonly repository: Repository<User>) {}

  findById(id: number, manager?: EntityManager) {
    return manager
      ? manager.findOne(User, { where: { id }, lock: { mode: "pessimistic_write" } })
      : this.repository.findOneBy({ id })
  }

  findByUsername(username: string) {
    return this.repository.findOneBy({ username })
  }

  findByEmail(email: string) {
    return this.repository.findOneBy({ email })
  }

  findMany(dto: FindUsersDto) {
    return this.repository.findAndCount({
      where: dto.role ? { role: dto.role } : {},
      select: { id: true, username: true, email: true, role: true },
      take: dto.limit,
      skip: dto.limit * (dto.page - 1)
    })
  }

  save(user: User, manager?: EntityManager) {
    return manager ? manager.save(User, user) : this.repository.save(user)
  }

  deleteById(id: number) {
    return this.repository.delete(id)
  }
}
