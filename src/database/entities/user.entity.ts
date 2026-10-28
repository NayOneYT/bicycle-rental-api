import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

export enum UserRole {
  Admin = "Admin",
  User = "User"
}

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ unique: true, length: 50 })
  username: string

  @Column({ unique: true })
  email: string

  @Column({ name: "password_hash" })
  passwordHash: string

  @Column({ type: "enum", enum: UserRole, default: UserRole.User })
  role: UserRole
}
