import { Model } from 'mongoose';
import { Booking } from './Schemas/bookings.schema';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private bookingModel;
    constructor(bookingModel: Model<Booking>);
    create(createBookingDto: CreateBookingDto, userId: string): Promise<Booking>;
    findMyBookings(userId: string): Promise<Booking[]>;
}
