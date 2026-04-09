import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class Booking extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    userId!: Types.ObjectId; // [cite: 26]

  @Prop({ type: Types.ObjectId, ref: 'Property', required: true })
    propertyId!: Types.ObjectId; // [cite: 26]

  @Prop({ required: true })
    checkInDate!: Date; // [cite: 26, 40]

  @Prop({ required: true })
    checkOutDate!: Date; // [cite: 26, 40]
}

export const BookingSchema = SchemaFactory.createForClass(Booking);