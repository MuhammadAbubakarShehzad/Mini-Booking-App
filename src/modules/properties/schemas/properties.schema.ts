import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class Property extends Document {
  @Prop({ required: true })
    title!: string; // [cite: 22]

  @Prop()
    description!: string; // [cite: 22]

  @Prop({ required: true })
    pricePerNight!: number; // [cite: 22]

  @Prop({ required: true })
    location!: string; // [cite: 22]

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    ownerId!: Types.ObjectId; // [cite: 22]
}

export const PropertySchema = SchemaFactory.createForClass(Property);