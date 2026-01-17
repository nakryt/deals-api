import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Deal } from '../../deals/entities/deal.entity';

@Entity('clients')
export class Client {
  @ApiProperty({
    description: 'Унікальний ідентифікатор клієнта',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: "Ім'я клієнта",
    example: 'Володимир Пестов',
  })
  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @ApiProperty({
    description: 'Email клієнта',
    example: 'volodymyr.pestov@example.com',
  })
  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  email: string;

  @ApiProperty({
    description: 'Телефон клієнта',
    example: '+380971234567',
    required: false,
  })
  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string;

  @ApiProperty({
    description: 'Дата створення запису',
    example: '2025-11-26T00:00:00.000Z',
  })
  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @ApiProperty({
    description: 'Дата останнього оновлення',
    example: '2025-11-26T00:00:00.000Z',
  })
  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ApiProperty({
    description: 'Список угод клієнта',
    type: () => Deal,
    isArray: true,
  })
  @OneToMany(() => Deal, (deal) => deal.client, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  deals: Deal[];
}
