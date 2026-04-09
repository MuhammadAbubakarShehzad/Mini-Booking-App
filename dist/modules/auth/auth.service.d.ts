import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
export declare class AuthService {
    private usersService;
    private jwtService;
    [x: string]: any;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(createUserDto: CreateUserDto): Promise<import("../user/schemas/user.schema").User>;
    login(loginDto: any): Promise<{
        access_token: string;
    }>;
}
