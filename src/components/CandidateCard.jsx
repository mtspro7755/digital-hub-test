const CandidateCard = ({ project, score }) => {

    // logique badge dynamique
    const getBadgeColor = () => {
        if (score >= 60) return "bg-green-500";
        if (score >= 40) return "bg-orange-400";
        return "bg-red-500";
    };

    return (
        <div className="relative bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">

            {/* Badge dynamique */}
            <div
                className={`absolute top-0 right-0 ${getBadgeColor()} text-white px-4 py-2 
        rounded-tl-lg rounded-br-lg rounded-tr-none rounded-bl-none`}
            >
                {score}
            </div>

            <div>
                <h2 className="text-xl font-bold mt-1">{project}</h2>
            </div>

            <div className="flex gap-2 mt-4">
                <button className="px-4 py-2 border rounded text-gray-600">
                    Détails
                </button>

                <button className="px-4 py-2 rounded bg-blue-500 text-white">
                    Évaluer
                </button>
            </div>

        </div>
    );
};

export default CandidateCard;