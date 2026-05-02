import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as dotenv from 'dotenv';

dotenv.config();
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    // 1. Create a connection pool using your environment variable
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    
    // 2. Initialize the adapter
    const adapter = new PrismaPg(pool);

    // 3. Pass the adapter to the super() call
    super({ adapter });
  }

  async onModuleInit() {    
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
