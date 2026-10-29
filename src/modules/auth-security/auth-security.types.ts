import { UserRole } from "@/database/entities/user.entity.js"

export type JwtAccessPayload = {
  userId: number
  role: UserRole
}

export type JwtRefreshPayload = {
  userId: number
}

export type JwtRefreshRequestUser = {
  id: number
}

export type JwtAccessRequestUser = {
  id: number
  role: UserRole
}
