import { getAllActors, getAllDirectors } from "@/lib/catalog";
import CastCrewClient from "@/components/CastCrewClient";

export default async function CastCrew() {

    const [actors, directors] = await Promise.all([
        getAllActors(),
        getAllDirectors()
    ]);

    return (
        <CastCrewClient
            actors={actors}
            directors={directors}
        />
    );
}