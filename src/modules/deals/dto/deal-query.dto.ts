import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsUUID, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { DealStatus } from '../entities/deal.entity';

export class DealQueryDto {
  @ApiProperty({
    description: 'Фільтр за статусом угоди',
    enum: DealStatus,
    required: false,
  })
  @IsOptional()
  @IsEnum(DealStatus, { message: 'Невірний статус угоди' })
  status?: DealStatus;

  @ApiProperty({
    description: 'Фільтр за ID клієнта',
    example: '550e8400-e29b-41d4-a716-446655440000',
    required: false,
  })
  @IsOptional()
  @IsUUID('4', { message: 'ID клієнта повинен бути валідним UUID' })
  clientId?: string;

  @ApiProperty({
    description: 'Номер сторінки',
    example: 1,
    required: false,
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Номер сторінки повинен бути цілим числом' })
  @Min(1, { message: 'Номер сторінки повинен бути не менше 1' })
  page?: number = 1;

  @ApiProperty({
    description: 'Кількість записів на сторінці',
    example: 10,
    required: false,
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Ліміт повинен бути цілим числом' })
  @Min(1, { message: 'Ліміт повинен бути не менше 1' })
  @Max(100, { message: 'Ліміт не може перевищувати 100' })
  limit?: number = 10;
}
