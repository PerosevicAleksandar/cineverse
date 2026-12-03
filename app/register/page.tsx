import { SectionTitle } from "@/components/SectionTitle";
import { signUpAction } from "@/actions/auth";
import Link from "next/link";

export default function Register() {
    return (
        <section className="py-16">
            <div className="container">
                <div className="mx-auto max-w-md stack">
                    <div className="text-center">
                        <SectionTitle
                            eyebrow="Join Cineverse"
                            title="Create an Account"
                            description="Discover movies and build your personal wishlist."
                        />
                    </div>
                    <form action={signUpAction} className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-8">
                        <input type="text" name="first_name" placeholder="First Name" className="auth-input" required />
                        <input type="text" name="last_name" placeholder="Last Name" className="auth-input" required />
                        <input type="email" name="email" placeholder="Email" className="auth-input" required />
                        <input type="password" name="password" placeholder="Password" className="auth-input" required />
                        <button
                            type="submit"
                            className="cursor-pointer rounded-xl bg-primary px-6 py-3.5 font-semibold text-white transition-colors hover:bg-primary-hover"
                        >Create Account</button>
                        <p className="text-center text-sm text-muted">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="text-primary hover:underline"
                            >
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}