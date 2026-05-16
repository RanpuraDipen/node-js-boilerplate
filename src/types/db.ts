import { InferSelectModel, InferInsertModel } from 'drizzle-orm';
import { usersTable } from '../database/schema/users';

export type User = InferSelectModel<typeof usersTable>;
export type NewUser = InferInsertModel<typeof usersTable>;
