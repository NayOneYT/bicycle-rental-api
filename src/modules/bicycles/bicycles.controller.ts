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
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from "@nestjs/swagger"

import { Bicycle } from "@/database/entities/bicycle.entity.js"
import { ApiForbiddenError, ApiParamId, ApiUnauthorizedError, ApiValidationError } from "@/shared/decorators/index.js"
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
  @ApiOkResponse({
    description: "Постраничный список велосипедов",
    examples: {
      bicyclesFound: {
        summary: "Велосипеды найдены",
        value: {
          data: [
            {
              id: 1,
              model: "Stark Router 27.4 HD",
              location: "г. Витебск, ул. Ленина, 54",
              status: "Available",
              pricePerHour: "12.34",
              createdAt: "2026-11-05T19:26:37.474Z",
              updatedAt: "2026-11-05T19:26:37.474Z"
            },
            {
              id: 2,
              model: "Trek Marlin 7",
              location: "г. Витебск, ул. Ленина, 54",
              status: "Available",
              pricePerHour: "43.21",
              createdAt: "2026-11-05T19:26:37.474Z",
              updatedAt: "2026-11-05T19:26:37.474Z"
            }
          ],
          meta: {
            total: 2,
            page: 1,
            limit: 10
          }
        }
      },
      bicyclesNotFound: {
        summary: "Велосипеды не найдены",
        value: {
          data: [],
          meta: {
            total: 0,
            page: 1,
            limit: 10
          }
        }
      }
    }
  })
  @ApiValidationError()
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
  @ApiCreatedResponse({
    description: "Велосипед успешно создан",
    example: {
      bicycle: {
        id: 1,
        model: "Stark Router 27.4 HD",
        location: "г. Витебск, ул. Ленина, 54",
        status: "Available",
        pricePerHour: "12.34",
        createdAt: "2026-11-05T19:26:37.474Z",
        updatedAt: "2026-11-05T19:26:37.474Z"
      }
    }
  })
  @ApiUnauthorizedError()
  @ApiForbiddenError()
  @ApiValidationError()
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
  @ApiOkResponse({
    description: "Велосипед успешно обновлен",
    example: {
      bicycle: {
        id: 1,
        model: "Stark Router 27.4 HD",
        location: "г. Витебск, ул. Ленина, 54",
        status: "Available",
        pricePerHour: "12.34",
        createdAt: "2026-11-05T19:26:37.474Z",
        updatedAt: "2026-11-05T19:26:37.474Z"
      }
    }
  })
  @ApiUnauthorizedError()
  @ApiForbiddenError()
  @ApiValidationError()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @ApiParamId("ID велосипеда.")
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateBicycleDto) {
    return { bicycle: await this.bicyclesService.update(id, dto) }
  }

  @ApiBearerAuth()
  @ApiOperation({
    summary: "(Администраторы) Удалить велосипед",
    description: "Удаляет велосипед из системы по указанному ID."
  })
  @ApiNoContentResponse({ description: "Велосипед успешно удален" })
  @ApiUnauthorizedError()
  @ApiForbiddenError()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParamId("ID велосипеда.")
  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.bicyclesService.delete(id)
  }
}
