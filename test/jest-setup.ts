import { DataSource } from 'typeorm';

/**
 * Test database setup utilities
 * Use these helpers in your integration tests
 */

let testDataSource: DataSource;

/**
 * Create a test database connection
 */
export async function createTestDatabase(): Promise<DataSource> {
  testDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: parseInt(process.env.DATABASE_PORT || '5432'),
    username: process.env.DATABASE_USER || 'petrescue',
    password: process.env.DATABASE_PASSWORD || 'petrescue123',
    database: process.env.DATABASE_NAME || 'pet_rescue_db_test',
    entities: ['src/entities/**/*.entity.ts'],
    synchronize: true, // Only for testing
    dropSchema: true, // Clean database on each test run
  });

  await testDataSource.initialize();
  return testDataSource;
}

/**
 * Close test database connection
 */
export async function closeTestDatabase(): Promise<void> {
  if (testDataSource && testDataSource.isInitialized) {
    await testDataSource.destroy();
  }
}

/**
 * Clear all data from test database
 */
export async function clearDatabase(): Promise<void> {
  if (!testDataSource || !testDataSource.isInitialized) {
    throw new Error('Test database not initialized');
  }

  const entities = testDataSource.entityMetadatas;

  for (const entity of entities) {
    const repository = testDataSource.getRepository(entity.name);
    await repository.query(`TRUNCATE TABLE "${entity.tableName}" CASCADE;`);
  }
}

/**
 * Create mock repository for unit tests
 */
export function createMockRepository() {
  return {
    find: jest.fn(),
    findOne: jest.fn(),
    findAndCount: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    remove: jest.fn(),
    createQueryBuilder: jest.fn(() => ({
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      leftJoinAndSelect: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      take: jest.fn().mockReturnThis(),
      getMany: jest.fn(),
      getManyAndCount: jest.fn(),
      getOne: jest.fn(),
    })),
  };
}

