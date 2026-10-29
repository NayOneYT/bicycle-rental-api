import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Column } from "typeorm"
import { User } from "./user.entity.js"

@Entity("user_sessions")
export class UserSession {
  @PrimaryGeneratedColumn()
  id: number

  @ManyToOne(() => User, { nullable: false, onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  userId: number

  @Column({ name: "refresh_token", unique: true })
  refreshToken: string
}
