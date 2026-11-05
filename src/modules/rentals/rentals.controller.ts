import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards
} from "@nestjs/common"
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger"

import { Rental } from "@/database/entities/rental.entity.js"
import { ApiParamId } from "@/shared/decorators/index.js"
import { PaginationResponse } from "@/shared/pagination/pagination.types.js"

import { JwtAccessRequestUser } from "../auth-security/auth-security.types.js"
import { AdminGuard, JwtAccessGuard } from "../auth-security/guards/index.js"
import { CreateRentalDto, FindRentalsDto } from "./dto/index.js"
import { RentalsService } from "./rentals.service.js"

@ApiTags("Прокаты")
@ApiBearerAuth()
@UseGuards(JwtAccessGuard)
@Controller("rentals")
export class RentalsController {
  constructor(private readonly rentalsService: RentalsService) {}

  @ApiOperation({
    summary: "(Администраторы) Получить прокаты",
    description: "Возвращает постраничный список прокатов с возможностью фильтрации по времени начала и статусу."
  })
  @UseGuards(AdminGuard)
  @Get()
  async findMany(@Query() dto: FindRentalsDto): Promise<PaginationResponse<Rental>> {
    const [rentals, total] = await this.rentalsService.findMany(dto)
    return { data: rentals, meta: { total, page: dto.page, limit: dto.limit } }
  }

  @ApiOperation({
    summary: "(Пользователи) Получить свои прокаты",
    description:
      "Возвращает постраничный список прокатов пользователя с возможностью фильтрации по времени начала и статусу."
  })
  @Get("my")
  async myRentals(@Req() req: { user: JwtAccessRequestUser }, @Query() dto: FindRentalsDto) {
    const [rentals, total] = await this.rentalsService.myRentals(req.user.id, dto)
    return { data: rentals, meta: { total, page: dto.page, limit: dto.limit } }
  }

  @ApiOperation({
    summary: "(Пользователи) Создать прокат",
    description:
      "Создает и возвращает новый прокат в системе если у велосипеда с переданным ID нет пересекающихся по времени прокатов."
  })
  @Post()
  create(@Req() req: { user: JwtAccessRequestUser }, @Body() dto: CreateRentalDto) {
    return this.rentalsService.create(req.user.id, dto)
  }

  @ApiOperation({
    summary: "(Пользователи) Отменить прокат",
    description:
      "Отменяет активный прокат по указанному ID. Отмена доступна клиенту, создавшему этот прокат, до получения велосипеда."
  })
  @ApiParamId("ID проката.")
  @HttpCode(HttpStatus.NO_CONTENT)
  @Patch(":id/cancel")
  cancel(@Req() req: { user: JwtAccessRequestUser }, @Param("id", ParseIntPipe) id: number) {
    return this.rentalsService.cancel(req.user.id, id)
  }

  @ApiOperation({
    summary: "(Администраторы) Начать прокат",
    description:
      "Начинает активный прокат. Начать прокат можно только после наступления назначеного времени и если забронированный велосипед доступен."
  })
  @ApiParamId("ID проката.")
  @UseGuards(AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Patch(":id/start")
  start(@Param("id", ParseIntPipe) id: number) {
    return this.rentalsService.start(id)
  }

  @ApiOperation({
    summary: "(Администраторы) Завершить прокат",
    description:
      "Завершает активный прокат после возврата велосипеда в пункт проката. Фиксируется время окончания проката, возвращенный велосипед становится доступным."
  })
  @ApiParamId("ID проката.")
  @UseGuards(AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Patch(":id/complete")
  complete(@Param("id", ParseIntPipe) id: number) {
    return this.rentalsService.complete(id)
  }
}
