import { Request, Response } from 'express';
import { UserService } from '../services/UserService';
import { catchAsync } from '../../utils/catchAsync';

export class UserController {
  static getAll = catchAsync(async (_req: Request, res: Response) => {
    const users = await UserService.getAll();

    res.json({ success: true, data: users });
  });
}
