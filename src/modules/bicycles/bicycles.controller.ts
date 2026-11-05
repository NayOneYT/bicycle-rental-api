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
import { ApiBearerAuth } from "@nestjs/swagger"

import { Bicycle } from "@/database/entities/bicycle.entity.js"
import { ApiParamId } from "@/shared/decorators/index.js"
import type { PaginationResponse } from "@/shared/pagination/pagination.types.js"

import { AdminGuard, JwtAccessGuard } from "../auth-security/guards/index.js"
import { BicyclesService } from "./bicycles.service.js"
import { CreateBicycleDto, FindBicyclesDto } from "./dto/index.js"
import { UpdateBicycleDto } from "./dto/update-bicycle.dto.js"

@Controller("bicycles")
export class BicyclesController {
  constructor(private readonly bicyclesService: BicyclesService) {}

  @Get()
  async findMany(@Query() dto: FindBicyclesDto): Promise<PaginationResponse<Bicycle>> {
    const [bicycles, total] = await this.bicyclesService.findMany(dto)
    return { data: bicycles, meta: { total, page: dto.page, limit: dto.limit } }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Post()
  async create(@Body() dto: CreateBicycleDto) {
    return { bicycle: await this.bicyclesService.create(dto) }
  }

  @ApiBearerAuth()
  @ApiParamId("ID велосипеда.")
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateBicycleDto) {
    return { bicycle: await this.bicyclesService.update(id, dto) }
  }

  @ApiBearerAuth()
  @ApiParamId("ID велосипеда.")
  @UseGuards(JwtAccessGuard, AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.bicyclesService.delete(id)
  }
}
