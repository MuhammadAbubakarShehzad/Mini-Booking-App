"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bookings_schema_1 = require("./Schemas/bookings.schema");
let BookingsService = class BookingsService {
    bookingModel;
    constructor(bookingModel) {
        this.bookingModel = bookingModel;
    }
    async create(createBookingDto, userId) {
        const { propertyId, checkInDate, checkOutDate } = createBookingDto;
        const start = new Date(checkInDate);
        const end = new Date(checkOutDate);
        const overlappingBooking = await this.bookingModel.findOne({
            propertyId,
            $or: [
                { checkInDate: { $lt: end }, checkOutDate: { $gt: start } }
            ],
        });
        if (overlappingBooking) {
            throw new common_1.ConflictException('Property is already booked for these dates.');
        }
        const newBooking = new this.bookingModel({
            ...createBookingDto,
            userId,
            checkInDate: start,
            checkOutDate: end,
        });
        return newBooking.save();
    }
    async findMyBookings(userId) {
        return this.bookingModel.find({ userId }).populate('propertyId').exec();
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(bookings_schema_1.Booking.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map