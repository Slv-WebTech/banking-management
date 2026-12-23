const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongoServer.getUri();
  process.env.JWT_SECRET = 'test-secret-do-not-use-in-production';
  process.env.CLIENT_URL = 'http://localhost:5173';
  // MongoDB driver 7 loads `os` via dynamic import(), which Jest's VM cannot run; hand it in directly.
  await mongoose.connect(process.env.MONGO_URI, { runtimeAdapters: { os: require('os') } });
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  await Promise.all(Object.values(collections).map((collection) => collection.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});
