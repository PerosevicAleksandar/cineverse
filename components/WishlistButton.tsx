"use client";

import { useFormStatus } from "react-dom";
import { Heart, LoaderCircle } from "lucide-react";

export function WishlistButton({
    inWishlist
}: {
    inWishlist: boolean;
}) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            aria-pressed={inWishlist}
            className={`flex cursor-pointer items-center justify-center gap-3 rounded-xl border px-6 py-3.5 font-semibold transition-all duration-200 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 ${
                inWishlist
                    ? "border-primary bg-primary text-white hover:bg-primary-hover"
                    : "border-border bg-surface-elevated text-foreground hover:border-primary"
            }`}
        >
            {pending ? (
                <LoaderCircle size={20} className="animate-spin" />
            ) : (
                <Heart
                    size={20}
                    fill={inWishlist ? "currentColor" : "none"}
                />
            )}

            <span>
                {pending
                    ? inWishlist
                        ? "Removing..."
                        : "Adding..."
                    : inWishlist
                        ? "In Wishlist"
                        : "Add to Wishlist"}
            </span>
        </button>
    );
}