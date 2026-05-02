import * as dotenv from 'dotenv';
dotenv.config();
export const jwtConstants = {
  secret: process.env.JWT_SECRET || 'please_set_a_secure_secret',
  expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10)
};