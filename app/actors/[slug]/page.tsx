import { getActorBySlug } from "@/lib/catalog";
import { Profile } from "@/components/Profile";
import { notFound } from "next/navigation";

export default async function ActorProfile({
    params
}: {
    params: Promise<{ slug: string }>;
}) {

    const { slug } = await params;

    const actor = await getActorBySlug(slug);

    if (!actor) notFound();

    return <Profile person={actor} role="actor" />;

}