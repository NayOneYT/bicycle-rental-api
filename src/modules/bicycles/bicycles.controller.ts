import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards
} from "@nestjs/common"
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger"

import { Bicycle } from "@/database/entities/bicycle.entity.js"
import { ApiParamId } from "@/shared/decorators/index.js"
import type { PaginationResponse } from "@/shared/pagination/pagination.types.js"

import { AdminGuard, JwtAccessGuard } from "../auth-security/guards/index.js"
import { BicyclesService } from "./bicycles.service.js"
import { CreateBicycleDto, FindBicyclesDto } from "./dto/index.js"
import { UpdateBicycleDto } from "./dto/update-bicycle.dto.js"

@ApiTags("Велосипеды")
@Controller("bicycles")
export class BicyclesController {
  constructor(private readonly bicyclesService: BicyclesService) {}

  @ApiOperation({
    summary: "(Все) Получить велосипеды",
    description: "Возвращает постраничный список велосипедов с возможностью фильтрации по модели, локации и статусу."
  })
  @Get()
  async findMany(@Query() dto: FindBicyclesDto): Promise<PaginationResponse<Bicycle>> {
    const [bicycles, total] = await this.bicyclesService.findMany(dto)
    return { data: bicycles, meta: { total, page: dto.page, limit: dto.limit } }
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: "(Администраторы) Создать велосипед",
    description: "Создает и возвращает новый велосипед в системе."
  })
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Post()
  async create(@Body() dto: CreateBicycleDto) {
    return { bicycle: await this.bicyclesService.create(dto) }
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: "(Администраторы) Обновить велосипед",
    description: "Обновляет переданные поля велосипеда по указанному ID и возвращает обновленный велосипед."
  })
  @ApiParamId("ID велосипеда.")
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateBicycleDto) {
    return { bicycle: await this.bicyclesService.update(id, dto) }
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: "(Администраторы) Удалить велосипед",
    description: "Удаляет велосипед из системы по указанному ID."
  })
  @ApiParamId("ID велосипеда.")
  @UseGuards(JwtAccessGuard, AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.bicyclesService.delete(id)
  }
}
