import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';

@Injectable()
export class AuthService {
  [x: string]: any;
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  /**
   * Register a new user
   * Requirement: /auth/register [cite: 18, 30]
   */
  async register(createUserDto: CreateUserDto) {
    // Logic for hashing is encapsulated in UsersService [cite: 12]
    return this.usersService.create(createUserDto);
  }

  /**
   * Validate user and return JWT
   * Requirement: /auth/login [cite: 16, 18, 31]
   */
  async login(loginDto: any) {
    const { email, password } = loginDto;

    // 1. Find user by email [cite: 14]
    const user = await this.usersService.findByEmail(email);

    // 2. Check if user exists and compare hashed password [cite: 8]
    if (user && (await bcrypt.compare(password, user.password))) {
      // 3. Create JWT payload 
      const payload = { 
        email: user.email, 
        sub: user._id 
      };

      return {
        access_token: this.jwtService.sign(payload),
      };
    }

    // 4. Throw error if authentication fails 
    throw new UnauthorizedException('Invalid email or password');
  }
}