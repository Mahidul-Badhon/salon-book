import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import {
    createAuthMiddleware,
    APIError,
} from "better-auth/api";

const client = new MongoClient(
    process.env.DB_URI as string
);

const db = client.db("salon-book");

export const auth = betterAuth({

    database: mongodbAdapter(db, {
        client,
    }),

    secret: process.env.BETTER_AUTH_SECRET,

    baseURL: process.env.BETTER_AUTH_URL,

    user: {
        modelName: "users",

        additionalFields: {

            role: {
                type: ["admin", "customer"],
                input: false,
                defaultValue: "customer",
            },

            isBlocked: {
                type: "boolean",
                input: false,
                defaultValue: false,
            },

        },
    },

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 6,
        autoSignIn: true,
    },

    // Password validation on server
    hooks: {
        before: createAuthMiddleware(async (ctx) => {

            if (ctx.path === "/sign-up/email") {

                const password = ctx.body?.password;

                if (
                    typeof password !== "string" ||
                    password.length < 6 ||
                    !/[A-Z]/.test(password) ||
                    !/[a-z]/.test(password)
                ) {
                    throw new APIError("BAD_REQUEST", {
                        message:
                            "Password must contain at least 6 characters, one uppercase and one lowercase letter.",
                    });
                }

            }

        }),
    },

    // Google Authentication
    socialProviders: {
        google:
            process.env.GOOGLE_CLIENT_ID &&
            process.env.GOOGLE_CLIENT_SECRET
                ? {
                    clientId: process.env.GOOGLE_CLIENT_ID,
                    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                }
                : undefined,
    },

});