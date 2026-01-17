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
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientQueryDto } from './dto/client-query.dto';
import { Client } from './entities/client.entity';

@ApiTags('clients')
@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Post()
  @ApiOperation({ summary: 'Create client' })
  @ApiResponse({
    status: 201,
    description: 'Клієнта успішно створено',
    type: Client,
  })
  @ApiResponse({ status: 409, description: 'Email вже використовується' })
  create(@Body() createClientDto: CreateClientDto) {
    return this.clientsService.create(createClientDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all clients' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({
    status: 200,
    description: 'Список клієнтів з пагінацією',
  })
  findAll(@Query() query: ClientQueryDto) {
    return this.clientsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get client by ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'Client UUID' })
  @ApiResponse({
    status: 200,
    description: 'Клієнт знайдено',
    type: Client,
  })
  @ApiResponse({ status: 404, description: 'Клієнта не знайдено' })
  findOne(@Param('id') id: string) {
    return this.clientsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update client' })
  @ApiParam({ name: 'id', type: 'string', description: 'Client UUID' })
  @ApiResponse({
    status: 200,
    description: 'Клієнта успішно оновлено',
    type: Client,
  })
  @ApiResponse({ status: 404, description: 'Клієнта не знайдено' })
  @ApiResponse({ status: 409, description: 'Email вже використовується' })
  update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto) {
    return this.clientsService.update(id, updateClientDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete client' })
  @ApiParam({ name: 'id', type: 'string', description: 'Client UUID' })
  @ApiResponse({ status: 204, description: 'Клієнта успішно видалено' })
  @ApiResponse({ status: 404, description: 'Клієнта не знайдено' })
  remove(@Param('id') id: string) {
    return this.clientsService.remove(id);
  }
}
