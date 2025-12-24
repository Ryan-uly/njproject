import { User, type DefaultSession } from "next-auth";
import { type JWT } from "next-auth/jwt";
import { AdapterUser } from "@auth/core/adapters";

declare module "next-auth" {
    interface Session {
        user: User & DefaultSession["user"];
    }

    interface User {
        role: string;
    }
}

declare module "next-auth/jwt"
{
    interface JWT {
        sub: string;
        role: string;
    }
}
