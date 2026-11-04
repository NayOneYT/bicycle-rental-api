import { DataSource } from "typeorm"
import { Seeder } from "typeorm-extension"

import { appConfig } from "../../shared/app.config.js"
import { hashPassword } from "../../shared/utils/index.js"
import { User, UserRole } from "../entities/user.entity.js"

export class AdminSeeder implements Seeder {
  public async run(dataSource: DataSource) {
    const username = appConfig.admin.username
    const email = appConfig.admin.email
    const password = appConfig.admin.password
    const repository = dataSource.getRepository(User)
    const admin = await repository.findOneBy({ username })
    if (admin) return
    const passwordHash = await hashPassword(password)
    await repository.insert({ username, email, passwordHash, role: UserRole.Admin })
  }
}
