import { DataSource } from "typeorm"
import { Seeder } from "typeorm-extension"

import { hashPassword } from "../../shared/utils/index.js"
import { User, UserRole } from "../entities/user.entity.js"

export class AdminSeeder implements Seeder {
  public async run(dataSource: DataSource) {
    const username = process.env.ADMIN_USERNAME
    const email = process.env.ADMIN_EMAIL
    const password = process.env.ADMIN_PASSWORD
    if (!username || !email || !password) throw new Error("Administrator details are not specified in the env.")
    const repository = dataSource.getRepository(User)
    const admin = await repository.findOneBy({ username })
    if (admin) return
    const passwordHash = await hashPassword(password)
    await repository.insert({ username, email, passwordHash, role: UserRole.Admin })
  }
}
