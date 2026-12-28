"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";

import { authClient } from "@/lib/auth-client";

import type { SignUpFormProps } from "@/types/auth";
import type { ImageUploadResponse } from "@/types/image";

const SignUpForm = ({ googleEnabled }: SignUpFormProps) => {

    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [accountCreated, setAccountCreated] = useState(false);


    // Google authentication callback notification
    useEffect(() => {

        const params = new URLSearchParams(window.location.search);

        if (params.has("error")) {
            toast.add({
                title: "Authentication Failed",
                description: "Google authentication failed or was cancelled.",
            });
        }

        if (params.get("google") === "success") {

            authClient.getSession().then(({ data }) => {

                if (data?.user) {
                    toast.add({
                        title: "Authentication Successful",
                        description: "Welcome to SalonBook!",
                    });

                    router.replace("/");
                    router.refresh();
                }

            });

        }

    }, [router]);


    // Email and Password Registration
    const handleSignUp = async (
        event: FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const password = String(formData.get("password") || "");
        const image = formData.get("image");


        // Validate user information
        if (!accountCreated) {

            if (!name || !email || !password) {
                toast.add({
                    title: "Missing Information",
                    description: "Please complete all required fields.",
                });

                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                toast.add({
                    title: "Invalid Email",
                    description: "Please enter a valid email address.",
                });

                return;
            }

            const passwordPattern =
                /^(?=.*[a-z])(?=.*[A-Z]).{6,128}$/;

            if (!passwordPattern.test(password)) {
                toast.add({
                    title: "Invalid Password",
                    description:
                        "Use at least 6 characters, one uppercase and one lowercase letter.",
                });

                return;
            }

        }


        // Validate profile image
        if (!(image instanceof File) || image.size === 0) {
            toast.add({
                title: "Profile Image Required",
                description: "Please select a profile image.",
            });

            return;
        }

        if (
            !["image/jpeg", "image/png", "image/webp"].includes(image.type)
            || image.size > 2 * 1024 * 1024
        ) {
            toast.add({
                title: "Invalid Image",
                description: "Select a JPG, PNG or WebP image under 2 MB.",
            });

            return;
        }


        setLoading(true);

        let registered = accountCreated;

        try {

            // Create user account
            if (!registered) {

                const { error } = await authClient.signUp.email({
                    name,
                    email,
                    password,
                });

                if (error) {
                    throw new Error(
                        error.message || "Registration failed."
                    );
                }

                registered = true;
                setAccountCreated(true);

            }


            // Upload profile image
            const imageData = new FormData();

            imageData.append("image", image);
            const response = await fetch("/api/upload/profile", {
                method: "POST",
                body: imageData,
            });

            const result: ImageUploadResponse =
                await response.json();

            if (!response.ok || !result.imageUrl) {
                throw new Error(
                    result.message || "Image upload failed."
                );
            }

            // Save image URL in user profile
            const { error } = await authClient.updateUser({
                image: result.imageUrl,
            });

            if (error) {
                throw new Error(
                    error.message || "Profile image update failed."
                );
            }


            // Success Toast
            toast.add({
                title: "Registration Successful",
                description: "Your SalonBook account has been created.",
            });

            router.replace("/");
            router.refresh();

        } catch (error) {

            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong.";

            // Show relevant error toast
            toast.add({
                title: registered
                    ? "Profile Setup Incomplete"
                    : "Registration Failed",

                description: registered
                    ? `Your account was created. ${message} Please retry.`
                    : message,
            });

        } finally {

            setLoading(false);

        }

    };


    // Google Authentication
    const handleGoogleSignUp = async () => {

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
                callbackURL: "/sign-up?google=success",
                errorCallbackURL: "/sign-up",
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
                    Create an Account
                </h1>

                <p className="mt-2 text-sm text-slate-300">
                    Start your beauty journey with SalonBook.
                </p>

            </div>


            {/* Form Container */}
            <div className="p-6 sm:p-8">

                <form
                    onSubmit={handleSignUp}
                    noValidate
                    className="space-y-5"
                >

                    {/* Full Name */}
                    <div className="space-y-2">

                        <Label
                            htmlFor="name"
                            className="font-semibold text-brand-navy"
                        >
                            Full Name
                        </Label>

                        <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            autoComplete="name"
                            required
                            disabled={loading || accountCreated}
                            className="h-11"
                        />

                    </div>


                    {/* Email */}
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
                            disabled={loading || accountCreated}
                            className="h-11"
                        />

                    </div>


                    {/* Password */}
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
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                autoComplete="new-password"
                                required
                                disabled={loading || accountCreated}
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

                        <p className="text-xs leading-relaxed text-brand-muted">
                            Minimum 6 characters, including one uppercase
                            and one lowercase letter.
                        </p>

                    </div>


                    {/* Profile Image */}
                    <div className="space-y-2">

                        <Label
                            htmlFor="image"
                            className="font-semibold text-brand-navy"
                        >
                            Profile Image
                        </Label>

                        <Input
                            id="image"
                            name="image"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            required
                            disabled={loading}
                            className="h-auto cursor-pointer py-2.5"
                        />

                        <p className="text-xs text-brand-muted">
                            JPG, PNG or WebP. Maximum 2 MB.
                        </p>

                    </div>


                    {/* Signup Button */}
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
                        ) : accountCreated ? (
                            "Retry Profile Image"
                        ) : (
                            "Create Account"
                        )}

                    </Button>

                </form>


                {!accountCreated && (

                    <>

                        {/* Divider */}
                        <div className="my-6 flex items-center gap-4">

                            <div className="h-px flex-1 bg-brand-border" />

                            <span className="text-xs text-brand-muted">
                                OR
                            </span>

                            <div className="h-px flex-1 bg-brand-border" />

                        </div>


                        {/* Google Authentication */}
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleGoogleSignUp}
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


                        {/* Sign In Link */}
                        <p className="mt-6 text-center text-sm text-brand-muted">

                            Already have an account?{" "}

                            <Link
                                href="/sign-in"
                                className="font-bold text-brand-gold-dark hover:underline"
                            >
                                Sign In
                            </Link>

                        </p>

                    </>

                )}

            </div>

        </div>

    );

};

export default SignUpForm;