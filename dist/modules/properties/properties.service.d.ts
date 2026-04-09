import { Model } from 'mongoose';
import { Property } from './schemas/properties.schema';
import { CreatePropertyDto } from './dto/create-property.dto';
export declare class PropertiesService {
    private propertyModel;
    constructor(propertyModel: Model<Property>);
    create(createPropertyDto: CreatePropertyDto, ownerId: string): Promise<Property>;
    findAll(): Promise<Property[]>;
    findOne(id: string): Promise<Property>;
}
