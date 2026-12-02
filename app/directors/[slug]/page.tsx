import { getDirectorBySlug } from "@/lib/catalog";
import { Profile } from "@/components/Profile";
import { notFound } from "next/navigation";

export default async function DirectorProfile({
    params
}: {
    params: Promise<{ slug: string }>;
}) {

    const { slug } = await params;

    const director = await getDirectorBySlug(slug);

    if (!director) notFound();

    return <Profile person={director} role="director" />;

}