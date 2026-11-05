import { User } from "@/database/entities/user.entity.js"

export function discardThePassword(user: User) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash, ...userWithoutPassword } = user
  return userWithoutPassword
}
