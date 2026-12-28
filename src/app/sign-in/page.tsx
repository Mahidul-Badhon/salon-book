import type { Metadata } from "next";

import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = {
    title: "Sign In | SalonBook",
};

const SignInPage = () => {

    const googleEnabled = Boolean(
        process.env.GOOGLE_CLIENT_ID &&
        process.env.GOOGLE_CLIENT_SECRET
    );

    return (

        <section className="flex min-h-[calc(100dvh-72px)] items-center justify-center bg-brand-surface px-4 py-12">

            <SignInForm googleEnabled={googleEnabled} />

        </section>

    );

};

export default SignInPage;