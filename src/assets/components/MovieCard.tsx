interface MovieCardProps {
    title: string;
    watched: boolean;
}

const MovieCard = ({ title, watched }: MovieCardProps) => {
    return (
        <>
            <li className="flex items-center justify-between rounded-lg border  bg-white p-4">
                <span className={watched ? "line-through text-cf-gray" : ""}>
                    {title}
                </span>
                <span className="text-sm text-cf-gray">
                    {watched ? "Την είδα" : "Να τη δω"}
                </span>

            </li>
        </>
    )
}

export default MovieCard;