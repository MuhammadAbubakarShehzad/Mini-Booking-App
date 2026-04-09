import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class User extends Document {
  @Prop({ required: true })
    name!: string; // [cite: 14]

  @Prop({ unique: true, required: true })
    email!: string; // [cite: 14, 38]

  @Prop({ required: true })
    password!: string; // [cite: 14, 39]
}

export const UserSchema = SchemaFactory.createForClass(User);