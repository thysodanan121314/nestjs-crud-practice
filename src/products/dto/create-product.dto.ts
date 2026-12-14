import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @IsString() @IsNotEmpty() @MaxLength(150)
  name!: string;

  @IsOptional() @IsString()
  description?: string;

  @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) @Max(99999999.99)
  price!: number;

  @IsInt() @Min(0) @Max(1000000)
  stock!: number;
}