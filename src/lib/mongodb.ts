import { MongoClient } from "mongodb";

// 개발 중 핫 리로드로 연결이 계속 늘어나지 않도록 전역에 보관한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

/** MONGODB_URI가 설정되지 않았으면 null을 반환한다. */
export function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient.db(process.env.MONGODB_DB || "linknamu");
}
