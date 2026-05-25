"use client";

import "./styles.css";

type Props = {
    status: string;
    setStatus: any;
    gender: string;
    setGender: any;
    nameInput: string;
    setNameInput: any;
    setName: any;
    setPage: any;
};

const Filters = ({
    status,
    setStatus,
    gender,
    setGender,
    nameInput,
    setNameInput,
    setName,
    setPage
}: Props) => {

    const estados = ["", "Dead", "Alive", "unknown"];
    const generos = ["", "Female", "Male", "Genderless", "unknown"];

    const cambiarEstado = () => {
        const index = estados.indexOf(status);
        if (index === estados.length - 1) {
            setStatus(estados[0]);
        } else {
            setStatus(estados[index + 1]);
        }
        setPage(1);

    };

    const cambiarGenero = () => {
        const index = generos.indexOf(gender);
        if (index === generos.length - 1) {
            setGender(generos[0]);
        } else {
            setGender(generos[index + 1]);
        }

        setPage(1);

    };

    const buscar = () => {
        setName(nameInput);
        setPage(1);

    };

    return (
        <div className="ContainerFilters">
            <button onClick={cambiarEstado}>
                {status === "" ? "Estado" : status}
            </button>
            <button onClick={cambiarGenero}>
                {gender === "" ? "Género" : gender}
            </button>
            <input
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Buscar personaje"
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        buscar();
                    }
                }}
            />

            <button onClick={buscar}>
                Buscar
            </button>

        </div>
    );
};

export default Filters;