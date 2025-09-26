import { IsString, IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';
import { Decimal } from '@prisma/client/runtime/library';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNotEmpty()
  price: Decimal;

  @IsNumber()
  @Min(0)
  stock: number;
}
