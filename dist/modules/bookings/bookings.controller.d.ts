import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    book(createBookingDto: CreateBookingDto, req: any): Promise<import("./Schemas/bookings.schema").Booking>;
    getMyBookings(req: any): Promise<import("./Schemas/bookings.schema").Booking[]>;
}
