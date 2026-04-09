import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Property } from './schemas/properties.schema';
import { CreatePropertyDto } from './dto/create-property.dto';

@Injectable()
export class PropertiesService {
  constructor(@InjectModel(Property.name) private propertyModel: Model<Property>) {}

  async create(createPropertyDto: CreatePropertyDto, ownerId: string): Promise<Property> {
    const newProperty = new this.propertyModel({
      ...createPropertyDto,
      ownerId, // Set the owner from the JWT payload
    });
    return newProperty.save();
  }

  async findAll(): Promise<Property[]> {
    return this.propertyModel.find().populate('ownerId', 'name email').exec();
  }

  async findOne(id: string): Promise<Property> {
    const property = await this.propertyModel.findById(id).populate('ownerId', 'name email').exec();
    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }
    return property;
  }
}