import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreatePropertyDto {
  @IsString()
    @IsNotEmpty()
    title!: string;

  @IsString()
    description!: string;

  @IsNumber()
    @Min(1)
    pricePerNight!: number;

  @IsString()
    @IsNotEmpty()
    location!: string;
}