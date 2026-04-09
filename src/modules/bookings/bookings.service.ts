import { Injectable, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking } from './Schemas/bookings.schema';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(@InjectModel(Booking.name) private bookingModel: Model<Booking>) {}

  async create(createBookingDto: CreateBookingDto, userId: string): Promise<Booking> {
    const { propertyId, checkInDate, checkOutDate } = createBookingDto;
    
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);

    //  Logic: Find any booking where dates overlap
    const overlappingBooking = await this.bookingModel.findOne({
      propertyId,
      $or: [
        { checkInDate: { $lt: end }, checkOutDate: { $gt: start } }
      ],
    });

    if (overlappingBooking) {
      throw new ConflictException('Property is already booked for these dates.'); // 
    }

    const newBooking = new this.bookingModel({
      ...createBookingDto,
      userId,
      checkInDate: start,
      checkOutDate: end,
    });

    return newBooking.save();
  }

  // [cite: 35] Get bookings for the logged-in user
  async findMyBookings(userId: string): Promise<Booking[]> {
    return this.bookingModel.find({ userId }).populate('propertyId').exec();
  }
}