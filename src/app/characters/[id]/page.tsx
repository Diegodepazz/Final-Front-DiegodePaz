"use client";

import "./styles.css";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/api/api";
import { CharacterT } from "@/app/types/RicardoYMortirio";

const CharacterDetailPage = () => {

    const params = useParams();
    const router = useRouter();

    const id = params.id;

    const [character, setCharacter] = useState<CharacterT | null>(null);

    useEffect(() => {

        api.get(`/character/${id}`).then((e) => {

            setCharacter(e.data);

        });

    }, []);

    if (!character) {
        return <h1>Loading...</h1>;
    }

    return (
        <div className="ContainerCharacterDetail">

            <img src={character.image} />

            <div className="InfoCharacterDetail">

                <h1>{character.name}</h1>

                <p>
                    <strong>ID:</strong> {character.id}
                </p>

                <p>
                    <strong>Gender:</strong> {character.gender}
                </p>

                <p>
                    <strong>Status:</strong> {character.status}
                </p>

                <p>
                    <strong>Species:</strong> {character.species}
                </p>

                <p>
                    <strong>Origin:</strong> {character.origin.name}
                </p>

                <p>
                    <strong>Location:</strong> {character.location.name}
                </p>

                <button
                    className="BackButton"
                    onClick={() => router.back()}
                >
                    Volver
                </button>

            </div>

        </div>
    );
};

export default CharacterDetailPage;