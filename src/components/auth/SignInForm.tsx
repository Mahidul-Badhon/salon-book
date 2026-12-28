"use client";

import {
    useState,
    useEffect,
    useCallback,
    useRef,
} from "react";

import type { FormEvent } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Eye, EyeOff, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";

import { authClient } from "@/lib/auth-client";

import type { SignInFormProps } from "@/types/auth";


const SignInForm = ({ googleEnabled }: SignInFormProps) => {

    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const callbackHandled = useRef(false);


    // Complete login after successful authentication
    const completeSignIn = useCallback(async () => {

        const { data: session, error } =
            await authClient.getSession();

        if (error || !session?.user) {
            throw new Error("Unable to retrieve user session.");
        }

        const user = session.user;

        // Check blocked account
        if (user.isBlocked) {

            const { error: logoutError } =
                await authClient.signOut();

            toast.add({
                title: "Account Blocked",
                description: logoutError
                    ? "Your account is blocked. Please contact the administrator to resolve the session."
                    : "Your account has been blocked. Please contact the administrator.",
            });

            return;

        }

        // Successful login notification
        toast.add({
            title: "Sign In Successful",
            description: `Welcome back, ${user.name}!`,
        });

        // Redirect to homepage for now
        router.replace("/");
        router.refresh();

    }, [router]);


    // Handle Google authentication callback
    useEffect(() => {

        if (callbackHandled.current) {
            return;
        }

        const params = new URLSearchParams(
            window.location.search
        );

        if (params.has("error")) {

            callbackHandled.current = true;

            toast.add({
                title: "Authentication Failed",
                description: "Google authentication failed or was cancelled.",
            });

        }

        else if (params.get("google") === "success") {

            callbackHandled.current = true;

            completeSignIn().catch((error) => {

                toast.add({
                    title: "Sign In Failed",
                    description:
                        error instanceof Error
                            ? error.message
                            : "Something went wrong.",
                });

            });

        }

    }, [completeSignIn]);


    // Handle Email and Password Sign In
    const handleSignIn = async (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const email = String(
            formData.get("email") || ""
        ).trim();

        const password = String(
            formData.get("password") || ""
        );


        // Validate empty input fields
        if (!email || !password) {

            toast.add({
                title: "Missing Information",
                description: "Please enter your email and password.",
            });

            return;

        }


        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            toast.add({
                title: "Invalid Email",
                description: "Please enter a valid email address.",
            });

            return;

        }


        setLoading(true);

        try {

            // Authenticate user with Better Auth
            const { error } = await authClient.signIn.email({
                email,
                password,
            });

            if (error) {
                throw new Error(
                    error.message || "Invalid email or password."
                );
            }

            await completeSignIn();

        } catch (error) {

            toast.add({
                title: "Sign In Failed",
                description:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong. Please try again.",
            });

        } finally {

            setLoading(false);

        }

    };


    // Handle Google Sign In
    const handleGoogleSignIn = async () => {

        if (!googleEnabled) {

            toast.add({
                title: "Google Authentication Unavailable",
                description: "Google authentication is not configured yet.",
            });

            return;

        }

        setLoading(true);

        try {

            const { error } = await authClient.signIn.social({

                provider: "google",

                callbackURL: "/sign-in?google=success",

                errorCallbackURL: "/sign-in",

            });

            if (error) {
                throw new Error(
                    error.message || "Google authentication failed."
                );
            }

        } catch (error) {

            toast.add({
                title: "Google Authentication Failed",
                description:
                    error instanceof Error
                        ? error.message
                        : "Please try again.",
            });

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-brand-border bg-white shadow-lg">

            {/* Form Header */}
            <div className="bg-linear-to-br from-brand-navy to-brand-navy-light px-6 py-8 text-center">

                <h1 className="text-3xl font-bold text-white">
                    Welcome Back
                </h1>

                <p className="mt-2 text-sm text-slate-300">
                    Sign in to your SalonBook account.
                </p>

            </div>


            {/* Form Container */}
            <div className="p-6 sm:p-8">

                <form
                    onSubmit={handleSignIn}
                    noValidate
                    className="space-y-5"
                >

                    {/* Email Field */}
                    <div className="space-y-2">

                        <Label
                            htmlFor="email"
                            className="font-semibold text-brand-navy"
                        >
                            Email Address
                        </Label>

                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email address"
                            autoComplete="email"
                            required
                            disabled={loading}
                            className="h-11"
                        />

                    </div>


                    {/* Password Field */}
                    <div className="space-y-2">

                        <Label
                            htmlFor="password"
                            className="font-semibold text-brand-navy"
                        >
                            Password
                        </Label>

                        <div className="relative">

                            <Input
                                id="password"
                                name="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                required
                                disabled={loading}
                                className="h-11 pr-11"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-brand-muted"
                            >

                                {showPassword ? (
                                    <EyeOff className="h-5 w-5" />
                                ) : (
                                    <Eye className="h-5 w-5" />
                                )}

                            </button>

                        </div>

                    </div>


                    {/* Sign In Button */}
                    <Button
                        type="submit"
                        disabled={loading}
                        className="h-11 w-full bg-brand-gold font-bold text-brand-navy hover:bg-brand-gold-light"
                    >

                        {loading ? (

                            <>
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                                Please wait...
                            </>

                        ) : (

                            "Sign In"

                        )}

                    </Button>

                </form>


                {/* Divider */}
                <div className="my-6 flex items-center gap-4">

                    <div className="h-px flex-1 bg-brand-border" />

                    <span className="text-xs text-brand-muted">
                        OR
                    </span>

                    <div className="h-px flex-1 bg-brand-border" />

                </div>


                {/* Google Sign In */}
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="h-11 w-full border-brand-border font-semibold text-brand-navy"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
                    Continue with Google
                </Button>


                {/* Sign Up Link */}
                <p className="mt-6 text-center text-sm text-brand-muted">

                    Don`t have an account?{" "}

                    <Link
                        href="/sign-up"
                        className="font-bold text-brand-gold-dark hover:underline"
                    >
                        Sign Up
                    </Link>

                </p>

            </div>

        </div>

    );

};

export default SignInForm;