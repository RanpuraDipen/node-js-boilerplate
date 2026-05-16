import { db } from '../../database/db';
import { usersTable } from '../../database/schema/users';
import { User } from '../../types/db';

export class UserService {
  static async getAll(): Promise<User[]> {
    return db.select().from(usersTable);
  }
}
