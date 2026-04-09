import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';
export declare class PropertiesController {
    private readonly propertiesService;
    constructor(propertiesService: PropertiesService);
    create(createPropertyDto: CreatePropertyDto, req: any): Promise<import("./schemas/properties.schema").Property>;
    findAll(): Promise<import("./schemas/properties.schema").Property[]>;
    findOne(id: string): Promise<import("./schemas/properties.schema").Property>;
}
