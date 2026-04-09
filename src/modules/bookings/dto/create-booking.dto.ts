import { IsNotEmpty, IsDateString, IsMongoId } from 'class-validator';

export class CreateBookingDto {
  @IsMongoId()
    @IsNotEmpty()
    propertyId!: string;

  @IsDateString()
  @IsNotEmpty()
  checkInDate!: string; // [cite: 40]

  @IsDateString()
  @IsNotEmpty()
  checkOutDate!: string; // [cite: 40]
}