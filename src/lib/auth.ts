import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const mongoUrl = process.env.MONGODB_URL;
if (!mongoUrl) {
  throw new Error("MONGODB_URL is missing in environment variables");
}

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
  _mongoClientPromise?: Promise<MongoClient>;
};

const client =
  globalForMongo._mongoClient ??
  new MongoClient(mongoUrl, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000,
  });

if (!globalForMongo._mongoClientPromise) {
  globalForMongo._mongoClientPromise = client.connect();
}

globalForMongo._mongoClient = client;
globalForMongo._mongoClientPromise = globalForMongo._mongoClientPromise;

const db = client.db("chanel_24");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL?.trim(),
  trustedOrigins: [
    "http://localhost:3000",
    "https://news-five-rho-41.vercel.app",
    "https://news-7aib7eoqf-khandoker-fahim1.vercel.app",
  ],
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_SECRET_ID as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_SECRET_ID as string,
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  database: mongodbAdapter(db, {
    client,
  }),
});
