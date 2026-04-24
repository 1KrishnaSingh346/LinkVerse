import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcrypt";

async function generateUniqueUsername(name: string, email: string) {
  const base =
    name?.toLowerCase().replace(/\s+/g, "") ||
    email.split("@")[0].replace(/[^a-z0-9]/gi, "");

  let username = base;
  let exists = await User.findOne({ username });
  while (exists) {
    const random = Math.floor(1000 + Math.random() * 9000);
    username = `${base}${random}`;
    exists = await User.findOne({ username });
  }
  return username;
}
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),


    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        await connectDB();

        const user = await User.findOne({
          email: credentials.email.toLowerCase(),
        });

        if (
          user &&
          user.password &&
          (await bcrypt.compare(credentials.password, user.password))
        ) {
          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            username: user.username,
          };
        }

        return null;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as any).id;
        token.username = (user as any).username;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.username = token.username as string;
      }
      return session;
    },


    async signIn({ user, account }) {
      if (account?.provider === "google") {
        await connectDB();

        let dbUser = await User.findOne({
          email: user.email?.toLowerCase(),
        });

        if (!dbUser) {
          const username = await generateUniqueUsername(
            user.name || "",
            user.email || ""
          );

          dbUser = await User.create({
            name: user.name,
            email: user.email?.toLowerCase(),
            image: user.image,
            username,
          });
        }

        (user as any).id = dbUser._id.toString();
        (user as any).username = dbUser.username;
      }

      return true;
    },
  },

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};