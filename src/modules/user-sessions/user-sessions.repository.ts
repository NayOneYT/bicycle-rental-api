import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, Repository } from "typeorm"

import { UserSession } from "@/database/entities/user-sessions.entity.js"

@Injectable()
export class UserSessionsRepository {
  constructor(@InjectRepository(UserSession) private readonly repository: Repository<UserSession>) {}

  findByRefreshToken(refreshToken: string) {
    return this.repository.findOne({ where: { refreshToken }, relations: { user: true } })
  }

  deleteByRefreshToken(refreshToken: string) {
    return this.repository.delete({ refreshToken })
  }

  deleteAllByUserId(userId: number, manager: EntityManager) {
    return manager.delete(UserSession, { user: { id: userId } })
  }

  save(userSession: UserSession) {
    return this.repository.save(userSession)
  }
}
