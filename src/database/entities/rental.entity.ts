import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn
} from "typeorm"
import { User } from "./user.entity.js"
import { Bicycle } from "./bicycle.entity.js"

export enum RentalStatus {
  Active = "Active",
  Completed = "Completed",
  Cancelled = "Cancelled"
}

@Entity("rentals")
export class Rental {
  @PrimaryGeneratedColumn()
  id: number

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: "user_id" })
  user: User

  @ManyToOne(() => Bicycle, { nullable: false })
  @JoinColumn({ name: "bicycle_id" })
  bicycle: Bicycle

  @Column({ name: "start_time", type: "timestamptz" })
  startTime: Date

  @Column({ name: "end_time", type: "timestamptz" })
  endTime: Date

  @Column({ type: "enum", enum: RentalStatus, default: RentalStatus.Active })
  status: RentalStatus

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date
}
