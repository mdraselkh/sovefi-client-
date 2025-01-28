import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';
interface AuthenticatedRequest extends Request {
  user?: { id: number }; // Ensure 'id' exists
}
@Injectable()
export class LastActiveMiddleware implements NestMiddleware {
  constructor(private userService: AuthService) {}

  async use(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const userId = req?.user?.id || null; // Assuming user ID is set in `req.user` (from auth)
    if (userId) {
      await this.userService.updateLastActive(userId);
    }
    next();
  }
}
