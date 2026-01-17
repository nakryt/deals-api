import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class CreateClientDto {
  @ApiProperty({
    description: "Ім'я клієнта",
    example: 'Володимир Пестов',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Email клієнта',
    example: 'volodymyr.pestov@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    description: 'Телефон клієнта',
    example: '+380971234567',
    required: false,
  })
  @IsOptional()
  @IsString()
  phone?: string;
}
