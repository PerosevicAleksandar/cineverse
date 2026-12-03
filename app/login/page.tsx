"use client";

import { signInAction, AuthActionState } from "@/actions/auth";
import { SectionTitle } from "@/components/SectionTitle";
import { useActionState } from "react";
import Link from "next/link";

const initial: AuthActionState = undefined;

export default function LoginPage() {
    const [state, formAction, pending] = useActionState(signInAction, initial);

    return (
        <section className="py-16">
            <div className="container">
                <div className="mx-auto max-w-md stack">

                    <div className="text-center">
                        <SectionTitle
                            eyebrow="Welcome Back"
                            title="Login to Cineverse"
                            description="Sign in to access your personal wishlist."
                        />
                    </div>

                    <form action={formAction} className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-8">
                        <input type="email" name="email" className="auth-input" placeholder="Email" required />
                        <input type="password" name="password" className="auth-input" placeholder="Password" required />
                        {state?.error ? (
                            <p className="text-sm text-primary">
                                {state.error}
                            </p>
                        ) : null}
                        <button
                            type="submit"
                            disabled={pending}
                            className="cursor-pointer rounded-xl bg-primary px-6 py-3.5 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {pending ? "Logging in..." : "Login"}
                        </button>
                        <p className="text-center text-sm text-muted">
                            Don&apos;t have an account?{" "}
                            <Link
                                href="/register"
                                className="text-primary hover:underline"
                            >
                                Register
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}