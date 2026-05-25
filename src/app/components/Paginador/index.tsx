import "./styles.css";

type Props = {
    page: number;
    setPage: any;
    totalPages: number;
};

const Paginador = ({
    page,
    setPage,
    totalPages
}: Props) => {

    const pages = [
        1,
        2,
        3,
        page,
        totalPages - 2,
        totalPages - 1,
        totalPages
    ];

    const paginasSinRepetir = [...new Set(pages)]
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);

    return (
        <div className="ContainerPaginador">

            <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}>
                Anterior
            </button>

            {paginasSinRepetir.map((p) => (
                <button
                    key={p}
                    onClick={() => setPage(p)}>
                    {p}
                </button>
            ))}

            <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}>
                Siguiente
            </button>

        </div>
    );
};

export default Paginador;