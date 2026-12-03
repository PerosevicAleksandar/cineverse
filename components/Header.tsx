import Link from "next/link"
import { createServerSupabaseClient } from "@/utils/supabase/server"
import { signOutAction } from "@/actions/auth"
import { LogOut, Heart } from "lucide-react"

export async function Header() {

    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <header className="w-full border-b border-border bg-background">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                <Link
                    href="/"
                    className="text-2xl font-bold tracking-tight text-primary uppercase"
                >
                    <span className="text-foreground">Cine</span>verse
                </Link>

                <form action="/search" method="get" className="flex items-center gap-2">
                    <input
                        type="search"
                        name="q"
                        id="header-search-q"
                        placeholder="Search movies..."
                        className="w-56 rounded-lg border border-border bg-surface px-4 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary"
                        autoComplete="off"
                    />
                    <button type="submit" className="cursor-pointer rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover">Search</button>
                </form>

                <div className="flex items-center gap-8">
                    <Link
                        href="/"
                        className="text-foreground hover:text-primary transition-colors"
                    >
                        Home
                    </Link>
                    <Link
                        href="/movies"
                        className="text-foreground hover:text-primary transition-colors"
                    >
                        Movies
                    </Link>
                    <Link
                        href="/cast-crew"
                        className="text-foreground hover:text-primary transition-colors"
                    >
                        Cast & Crew
                    </Link>
                    {user ? (
                        <div className="flex items-center gap-3">
                            <Link href="/my-wishlist" aria-label="My Wishlist" className="nav-icon-action hover:border-primary hover:text-primary">
                                <Heart size={18} className="shrink-0" />
                                <span className="nav-icon-label">My Wishlist</span>
                            </Link>
                            <form action={signOutAction}>
                                <button
                                    type="submit"
                                    aria-label="Logout"
                                    className="nav-icon-action hover:bg-primary hover:border-primary"
                                >
                                    <LogOut size={18} className="shrink-0" />
                                    <span className="nav-icon-label">
                                        Logout
                                    </span>
                                </button>
                            </form>
                        </div>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-medium text-muted transition-colors duration-200 hover:text-foreground">Login</Link>
                            <Link href="/register" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-hover">Register</Link>
                        </>
                    )}
                </div>
            </nav>
        </header >
    )
}