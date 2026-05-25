export type CharacterT = {
    id: number;
    name: string;
    status: string;
    gender: string;
    image: string;
    species: string;
    origin: {
        name: string;
    };
    location: {
        name: string;
    };
};

export type ResultCharactersT = {
    info: {
        pages: number;
    };
    results: CharacterT[];
};