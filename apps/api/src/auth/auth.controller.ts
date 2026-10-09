import {
  Body,
  ConflictException,
  Controller,
  HttpCode,
  Inject,
  Post,
  UnauthorizedException,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import {
  AuthError,
  LoginInputSchema,
  RegisterInputSchema,
  type AuthSession,
  type LoginInput,
  type RegisterInput,
} from '@devora/shared';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { AuthRateLimitGuard } from './auth-rate-limit.guard';
import { AuthService } from './auth.service';

function toHttp(error: unknown): never {
  if (error instanceof AuthError) {
    if (error.code === 'email_taken') throw new ConflictException(error.code);
    throw new UnauthorizedException(error.code);
  }
  throw error;
}

// Per-IP abuse protection runs before validation/handler on both endpoints.
@Controller('auth')
@UseGuards(AuthRateLimitGuard)
export class AuthController {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  @Post('register')
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(RegisterInputSchema))
  async register(@Body() body: RegisterInput): Promise<AuthSession> {
    try {
      return await this.auth.register(body);
    } catch (error) {
      return toHttp(error);
    }
  }

  @Post('login')
  @HttpCode(200)
  @UsePipes(new ZodValidationPipe(LoginInputSchema))
  async login(@Body() body: LoginInput): Promise<AuthSession> {
    try {
      return await this.auth.login(body);
    } catch (error) {
      return toHttp(error);
    }
  }
}
