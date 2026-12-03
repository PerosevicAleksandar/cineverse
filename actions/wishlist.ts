"use server";

import { createServerSupabaseClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function addToWishlistAction(formData: FormData) {
    const movieId = String(formData.get("movie_id") ?? "");

    if (!movieId) return;

    const supabase = await createServerSupabaseClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
        const { error } = await supabase.from("wishlist").insert({
            user_id: user.id,
            movie_id: movieId
        });

        if (error) {
            console.error(error);
            return;
        }

        revalidatePath("/movies/[slug]", "page");
        revalidatePath("/my-wishlist");
    }
}

export async function removeFromWishlistAction(formData: FormData) {
    const movieId = String(formData.get("movie_id") ?? "");

    if (!movieId) return;

    const supabase = await createServerSupabaseClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
        const { error } = await supabase
            .from("wishlist")
            .delete()
            .eq("user_id", user.id)
            .eq("movie_id", movieId);

        if (error) {
            console.error(error);
            return;
        }

        revalidatePath("/movies/[slug]", "page");
        revalidatePath("/my-wishlist");
    }
}