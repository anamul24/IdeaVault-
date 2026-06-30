import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/ideavault";
const client = new MongoClient(uri);
const db = client.db("ideavault");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
  secret: process.env.BETTER_AUTH_SECRET,
});

export async function authMiddleware(req) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });
    if (!session) return null;

    return { ...session.user, userId: session.user.id };
  } catch (error) {
    return null;
  }
}
