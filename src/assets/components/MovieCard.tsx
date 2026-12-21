interface MovieCardProps {
    title: string;
    watched: boolean;
    onToggle: () => void;
    onDelete: () => void;
}

const MovieCard = ({ title, watched, onToggle, onDelete }: MovieCardProps) => {
    return (
        <>
            <li className="flex items-center justify-between rounded-lg border  bg-white p-4">
                <button className={watched ? "line-through text-gray-400 cursor-pointer" : "cursor-pointer"}
                onClick={onToggle}
                >
                    { title }
                </button>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-700">
                        {watched ? "Την είδα" : "Να τη δώ"}
                    </span>
                    <button className="bg-red-900 px-3 py-1 text-white cursor-pointer"
                    onClick={onDelete}
                    >
                        Διαγραφή
                    </button>
                </div>
            </li>
        </>
    )
}

export default MovieCard;