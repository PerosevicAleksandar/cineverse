export type MovieGenre =
    | "Action"
    | "Adventure"
    | "Crime"
    | "Drama"
    | "Music"
    | "Mystery"
    | "Sci-Fi"
    | "Thriller"
    | "Western";

export interface Movie {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    description: string;
    releaseYear: number;
    durationMinutes: number;
    genres: MovieGenre[];
    directorSlug: string;
    actorSlugs: string[];
    rating: number;
    posterUrl: string;
    backdropUrl: string;
}

export interface Actor {
    id: string;
    slug: string;
    name: string;
    shortBio: string;
    bio: string;
}

export interface Director {
    id: string;
    slug: string;
    name: string;
    shortBio: string;
    bio: string;
}