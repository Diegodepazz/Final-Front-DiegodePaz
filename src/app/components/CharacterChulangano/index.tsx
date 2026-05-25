import "./styles.css";
import Link from "next/link";
import { CharacterT } from "@/app/types/RicardoYMortirio";

type Props = {
    character: CharacterT;
};

const CharacterChulangano = ({ character }: Props) => {

    return (
        <Link href={`/characters/${character.id}`} className="ContainerCharacter">
            <img src={character.image} />
            <div className="InfoCharacter">
                <h1>{character.name}</h1>
                <p>
                    <strong>Status:</strong> {character.status}
                </p>
                <p>
                    <strong>Gender:</strong> {character.gender}
                </p>
            </div>
        </Link>
    );
};

export default CharacterChulangano;