import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from "typeorm"

import { Rental } from "./rental.entity.js"

@Entity("reviews")
@Check("rating BETWEEN 1 AND 5")
export class Review {
  @PrimaryGeneratedColumn()
  id: number

  @OneToOne(() => Rental, { nullable: false })
  @JoinColumn({ name: "rental_id" })
  rental: Rental

  @Column()
  rating: number

  @Column({ length: 500 })
  comment: string

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date
}
