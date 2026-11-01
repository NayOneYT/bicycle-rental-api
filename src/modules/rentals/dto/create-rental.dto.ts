import { IsId, IsDate } from "@/shared/decorators/index.js"

export class CreateRentalDto {
  @IsId()
  bicycleId: number

  @IsDate()
  startTime: Date

  @IsDate()
  endTime: Date
}
