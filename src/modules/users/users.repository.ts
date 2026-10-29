import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { User } from "@/database/entities/user.entity.js"
import { Repository } from "typeorm"

@Injectable()
export class UsersRepository {
  constructor(@InjectRepository(User) private readonly repository: Repository<User>) {}

  findById(id: number) {
    return this.repository.findOneBy({ id })
  }

  findByUsername(username: string) {
    return this.repository.findOneBy({ username })
  }

  findByEmail(email: string) {
    return this.repository.findOneBy({ email })
  }

  save(user: User) {
    return this.repository.save(user)
  }
}
