import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { DealsService } from './deals.service';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { DealQueryDto } from './dto/deal-query.dto';
import { Deal, DealStatus } from './entities/deal.entity';

@ApiTags('deals')
@Controller('deals')
export class DealsController {
  constructor(private readonly dealsService: DealsService) {}

  @Post()
  @ApiOperation({ summary: 'Create deal' })
  @ApiResponse({
    status: 201,
    description: 'Угоду успішно створено',
    type: Deal,
  })
  @ApiResponse({ status: 404, description: 'Клієнта не знайдено' })
  create(@Body() createDealDto: CreateDealDto) {
    return this.dealsService.create(createDealDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all deals' })
  @ApiQuery({
    name: 'status',
    enum: DealStatus,
    required: false,
    description: 'Фільтр за статусом угоди',
  })
  @ApiQuery({
    name: 'clientId',
    required: false,
    type: String,
    description: 'Фільтр за ID клієнта',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: 200,
    description: 'Список угод з пагінацією та фільтрами',
  })
  findAll(@Query() query: DealQueryDto) {
    return this.dealsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get deal by ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'Deal UUID' })
  @ApiResponse({
    status: 200,
    description: 'Угоду знайдено',
    type: Deal,
  })
  @ApiResponse({ status: 404, description: 'Угоду не знайдено' })
  findOne(@Param('id') id: string) {
    return this.dealsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update deal' })
  @ApiParam({ name: 'id', type: 'string', description: 'Deal UUID' })
  @ApiResponse({
    status: 200,
    description: 'Угоду успішно оновлено',
    type: Deal,
  })
  @ApiResponse({ status: 404, description: 'Угоду або клієнта не знайдено' })
  update(@Param('id') id: string, @Body() updateDealDto: UpdateDealDto) {
    return this.dealsService.update(id, updateDealDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete deal' })
  @ApiParam({ name: 'id', type: 'string', description: 'Deal UUID' })
  @ApiResponse({ status: 204, description: 'Угоду успішно видалено' })
  @ApiResponse({ status: 404, description: 'Угоду не знайдено' })
  remove(@Param('id') id: string) {
    return this.dealsService.remove(id);
  }
}
