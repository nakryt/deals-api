import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsEnum,
  IsUUID,
} from 'class-validator';
import { DealStatus } from '../entities/deal.entity';

export class CreateDealDto {
  @ApiProperty({
    description: 'Назва угоди',
    example: 'Продаж CRM системи',
  })
  @IsString({ message: 'Назва повинна бути рядком' })
  @IsNotEmpty({ message: 'Назва не може бути порожньою' })
  title: string;

  @ApiProperty({
    description: 'Сума угоди',
    example: 50000,
  })
  @IsNumber({}, { message: 'Сума повинна бути числом' })
  @IsPositive({ message: 'Сума повинна бути додатним числом' })
  amount: number;

  @ApiProperty({
    description: 'Статус угоди',
    enum: DealStatus,
    example: DealStatus.NEW,
  })
  @IsEnum(DealStatus, { message: 'Невірний статус угоди' })
  status: DealStatus;

  @ApiProperty({
    description: 'ID клієнта',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID('4', { message: 'ID клієнта повинен бути валідним UUID' })
  @IsNotEmpty({ message: 'ID клієнта не може бути порожнім' })
  clientId: string;
}
