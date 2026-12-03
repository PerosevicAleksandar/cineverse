import { getMyWishlistMovies, getAllActors, getAllDirectors } from "@/lib/catalog";
import { createServerSupabaseClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { MovieCard } from "@/components/MovieCard";
import { SectionTitle } from "@/components/SectionTitle";
import { Heart } from "lucide-react";
import Link from "next/link";

export default async function MyWishlistPage() {

    const supabase = await createServerSupabaseClient();

    const {data: {user}} = await supabase.auth.getUser();

    if(!user) {
        redirect("/login");
    }

    const firstName = user.user_metadata.first_name?.trim() || "";

    const capitalizedName = firstName.charAt(0).toUpperCase() + firstName.slice(1);

    const title = capitalizedName
        ? `${capitalizedName}'s Wishlist`
        : "My Wishlist";

    const [movies, allActors, allDirectors] = await Promise.all([
        getMyWishlistMovies(user.id),
        getAllActors(),
        getAllDirectors()
    ]);

    return (
        <section className="py-12">
            <div className="container">
                <div className="flex flex-col gap-8">
                    <SectionTitle 
                        eyebrow = "Your Collection"
                        title = {title}
                        description = "All the movies you've saved, ready for your next movie night."
                    />

                    {movies.length > 0 ? (
                        <>
                            <p className="text-sm text-muted">
                                {movies.length}{" "}
                                {movies.length === 1
                                    ? "saved movie"
                                    : "saved movies"}
                            </p>

                            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
                                {movies.map((movie) => (
                                    <MovieCard
                                        key={movie.id}
                                        movie={movie}
                                        actors={allActors}
                                        director={allDirectors.find(
                                            (director) =>
                                                director.slug === movie.directorSlug
                                        )!}
                                    />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface px-6 py-16 text-center">
                            <Heart size={48} className="text-muted" />

                            <h2 className="text-2xl font-semibold">
                                Your wishlist is empty
                            </h2>

                            <p className="text-sm text-muted">
                                Discover movies you love and save them for later.
                            </p>

                            <Link
                                href="/movies"
                                className="mt-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
                            >
                                Explore Movies
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}