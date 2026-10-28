import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Check } from "typeorm"

export enum BicycleStatus {
  Available = "Available",
  Rented = "Rented"
}

@Entity("bicycles")
@Check("price_per_hour > 0")
export class Bicycle {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  model: string

  @Column()
  location: string

  @Column({ type: "enum", enum: BicycleStatus, default: BicycleStatus.Available })
  status: BicycleStatus

  @Column({ name: "price_per_hour", type: "decimal", precision: 4, scale: 2 })
  pricePerHour: string

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date
}
