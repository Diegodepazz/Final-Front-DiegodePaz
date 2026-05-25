"use client";

import "./style.css";
import { useEffect, useState } from "react";
import api from "@/api/api";
import { CharacterT, ResultCharactersT } from "./types/RicardoYMortirio";
import CharacterChulangano from "./components/CharacterChulangano";
import Filters from "./components/Filters";
import Paginador from "./components/Paginador";

const HomePage = () => {

    const [characters, setCharacters] = useState<CharacterT[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [status, setStatus] = useState("Alive");
    const [gender, setGender] = useState("Female");

    const [nameInput, setNameInput] = useState("");
    const [name, setName] = useState("");

    const cargarPersonajes = () => {

        api.get<ResultCharactersT>(
            `/character?page=${page}&status=${status}&gender=${gender}&name=${name}`
        ).then((e) => {

            setCharacters(e.data.results);
            setTotalPages(e.data.info.pages);

        }).catch(() => {

            setCharacters([]);

        });

    };

    useEffect(() => {

        cargarPersonajes();

    }, [page, status, gender, name]);

    return (
        <div className="ContainerCharacters">

            <Filters
                status={status}
                setStatus={setStatus}
                gender={gender}
                setGender={setGender}
                nameInput={nameInput}
                setNameInput={setNameInput}
                setName={setName}
                setPage={setPage}
            />

            {characters.length > 0 ? (
                characters.map((c) => (
                    <CharacterChulangano key={c.id} character={c} />
                ))
            ) : (
                <h1>No hay resultados</h1>
            )}

            <Paginador
                page={page}
                setPage={setPage}
                totalPages={totalPages}
            />

        </div>
    );
};

export default HomePage;