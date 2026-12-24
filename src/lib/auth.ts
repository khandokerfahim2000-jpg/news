import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const mongoUrl = process.env.MONGODB_URL;
if (!mongoUrl) {
  throw new Error("MONGODB_URL is missing in environment variables");
}

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
  _mongoClientPromise?: Promise<MongoClient | null>;
};

const client =
  globalForMongo._mongoClient ??
  new MongoClient(mongoUrl, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    family: 4,
  });

if (!globalForMongo._mongoClientPromise) {
  globalForMongo._mongoClientPromise = client.connect().catch((err) => {
    console.error("MongoDB initial connect failed:", err);
    globalForMongo._mongoClientPromise = undefined;
    globalForMongo._mongoClient = undefined;
    return null;
  });
}

globalForMongo._mongoClient = client;

const db = client.db("chanel_24");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL?.trim(),
  trustedOrigins: [
    "http://localhost:3000",
    "https://news-five-rho-41.vercel.app",
    "https://*.vercel.app",
  ],
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "github"],
    },
  },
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
