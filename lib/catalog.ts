import { createServerSupabaseClient } from "@/utils/supabase/server";
import type { Movie, MovieGenre, Actor, Director } from "@/lib/types";

type ActorRow = {
  id: string;
  slug: string;
  name: string;
  short_bio: string;
  bio: string;
};

type DirectorRow = {
  id: string;
  slug: string;
  name: string;
  short_bio: string;
  bio: string;
};

type MovieActorRow = {
  actor_slug: string;
};

type MovieRow = {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  release_year: number;
  duration_minutes: number;
  genres: MovieGenre[];
  director_slug: string;
  rating: number;
  poster_url: string;
  backdrop_url: string;
  movie_actors: MovieActorRow[];
};

const movieSelect = `
  id,
  slug,
  title,
  short_description,
  description,
  release_year,
  duration_minutes,
  genres,
  director_slug,
  rating,
  poster_url,
  backdrop_url,
  movie_actors (
    actor_slug
  )
` as const;

function mapMovieRow(row: MovieRow): Movie {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortDescription: row.short_description,
    description: row.description,
    releaseYear: row.release_year,
    durationMinutes: row.duration_minutes,
    genres: row.genres,
    directorSlug: row.director_slug,
    actorSlugs: row.movie_actors.map((actor) => actor.actor_slug),
    rating: row.rating,
    posterUrl: row.poster_url,
    backdropUrl: row.backdrop_url,
  };
}

function mapActorRow(row: ActorRow): Actor {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortBio: row.short_bio,
    bio: row.bio,
  };
}

function mapDirectorRow(row: DirectorRow): Director {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortBio: row.short_bio,
    bio: row.bio,
  };
}

export async function getAllMovies(): Promise<Movie[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("movies")
    .select(movieSelect)
    .order("title");

  if (error) throw new Error(error.message);

  return ((data ?? []) as unknown as MovieRow[]).map(mapMovieRow);
}

export async function getMovieBySlug(
  slug: string
): Promise<Movie | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("movies")
    .select(movieSelect)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  return mapMovieRow(data as unknown as MovieRow);
}

export async function getAllActors(): Promise<Actor[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("actors")
    .select("id, slug, name, short_bio, bio")
    .order("name");

  if (error) throw new Error(error.message);

  return ((data ?? []) as ActorRow[]).map(mapActorRow);
}

export async function getAllDirectors(): Promise<Director[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("directors")
    .select("id, slug, name, short_bio, bio")
    .order("name");

  if (error) throw new Error(error.message);

  return ((data ?? []) as DirectorRow[]).map(mapDirectorRow);
}

export async function getMovieGenres(): Promise<MovieGenre[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("movies")
    .select("genres");

  if (error) throw new Error(error.message);

  const genres = (data ?? []).flatMap(
    (row) => row.genres as MovieGenre[]
  );

  return Array.from(new Set(genres)).sort();
}

export async function getActorBySlug(
  slug: string
): Promise<Actor | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("actors")
    .select("id, slug, name, short_bio, bio")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  return mapActorRow(data as ActorRow);
}

export async function getDirectorBySlug(
  slug: string
): Promise<Director | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("directors")
    .select("id, slug, name, short_bio, bio")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  return mapDirectorRow(data as DirectorRow);
}

export async function getMoviesByDirector(
  directorSlug: string
): Promise<Movie[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("movies")
    .select(movieSelect)
    .eq("director_slug", directorSlug)
    .order("title");

  if (error) throw new Error(error.message);

  return ((data ?? []) as unknown as MovieRow[]).map(mapMovieRow);
}

export async function getMoviesByActor(
  actorSlug: string
): Promise<Movie[]> {
  const supabase = await createServerSupabaseClient();

  const { data: links, error: e1 } = await supabase
    .from("movie_actors")
    .select("movie_id")
    .eq("actor_slug", actorSlug);

  if (e1) throw new Error(e1.message);
  if (!links?.length) return [];

  const movieIds = links.map((row) => row.movie_id);

  const { data, error } = await supabase
    .from("movies")
    .select(movieSelect)
    .in("id", movieIds)
    .order("title");

  if (error) throw new Error(error.message);

  return ((data ?? []) as unknown as MovieRow[]).map(mapMovieRow);
}

type WishlistRow = {
    created_at: string;
    movies: MovieRow | MovieRow[] | null;
};

function pickMovie(
    movie: MovieRow | MovieRow[] | null | undefined
): MovieRow | null {
    if (movie == null) return null;
    return Array.isArray(movie) ? movie[0] ?? null : movie;
}

export async function getMyWishlistMovies(
    userId: string
): Promise<Movie[]> {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
        .from("wishlist")
        .select(`created_at, movies (${movieSelect})`)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);

    const rows = (data as unknown as WishlistRow[] | null) ?? [];

    return rows
        .map((row) => pickMovie(row.movies))
        .filter(Boolean)
        .map((movie) => mapMovieRow(movie as MovieRow));
}

export async function isMovieInWishlist(
    userId: string,
    movieId: string
): Promise<boolean> {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
        .from("wishlist")
        .select("movie_id")
        .eq("user_id", userId)
        .eq("movie_id", movieId)
        .maybeSingle();

    if (error) throw new Error(error.message);

    return data !== null;
}