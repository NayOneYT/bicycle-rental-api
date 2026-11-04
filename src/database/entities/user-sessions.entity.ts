import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm"

import { User } from "./user.entity.js"

@Entity("user_sessions")
export class UserSession {
  @PrimaryGeneratedColumn()
  id: number

  @ManyToOne(() => User, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user: User

  @Column({ name: "refresh_token", unique: true })
  refreshToken: string
}
