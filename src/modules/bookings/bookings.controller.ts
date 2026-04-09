import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // [cite: 17]

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @UseGuards(JwtAuthGuard) // [cite: 17]
  @Post() // [cite: 34]
  async book(@Body() createBookingDto: CreateBookingDto, @Request() req) {
    return this.bookingsService.create(createBookingDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my') // [cite: 35]
  async getMyBookings(@Request() req) {
    return this.bookingsService.findMyBookings(req.user.userId);
  }
}