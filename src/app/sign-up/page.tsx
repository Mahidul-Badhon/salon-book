import type { Metadata } from "next";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
    title: "Sign Up | SalonBook",
};

const SignUpPage = () => {

    const googleEnabled = Boolean(
        process.env.GOOGLE_CLIENT_ID &&
        process.env.GOOGLE_CLIENT_SECRET
    );

    return (

        <section className="flex min-h-[calc(100dvh-72px)] items-center justify-center bg-brand-surface px-4 py-12">

            <SignUpForm googleEnabled={googleEnabled} />

        </section>

    );

};

export default SignUpPage;