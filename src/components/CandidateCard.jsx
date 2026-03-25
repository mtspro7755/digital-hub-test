const CandidateCard = ({ project, score }) => {

    const getBadgeColor = () => {
        if (score >= 60) return "bg-green-500";
        if (score >= 40) return "bg-orange-400";
        return "bg-red-500";
    };

    //logique bouton ajoutée
    const isDisabled = score < 30;

    return (
        <div className="relative bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">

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

                <button
                    disabled={isDisabled}
                    className={`px-4 py-2 rounded text-white
                     ${isDisabled
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                >
                    Évaluer
                </button>
            </div>

        </div>
    );
};

export default CandidateCard;