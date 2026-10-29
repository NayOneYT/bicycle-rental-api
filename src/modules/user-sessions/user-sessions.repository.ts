import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { UserSession } from "@/database/entities/user-sessions.entity.js"
import { Repository } from "typeorm"

@Injectable()
export class UserSessionsRepository {
  constructor(@InjectRepository(UserSession) private readonly repository: Repository<UserSession>) {}

  findByRefreshToken(refreshToken: string) {
    return this.repository.findOneBy({ refreshToken })
  }

  deleteByRefreshToken(refreshToken: string) {
    return this.repository.delete({ refreshToken })
  }

  deleteAllByUserId(userId: number) {
    return this.repository.delete({ userId })
  }

  save(userSession: UserSession) {
    return this.repository.save(userSession)
  }
}
