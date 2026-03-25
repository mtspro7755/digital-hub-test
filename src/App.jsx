import CandidateCard from "./components/CandidateCard";
import { candidates } from "./data/candidates";

function App() {
  return (
      <div className="min-h-screen bg-gray-100 p-6">


        <h1 className="text-2xl font-bold mb-6">
          Liste des Candidatures
        </h1>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {candidates.map((candidate) => (
              <CandidateCard
                  key={candidate.id}
                  project={candidate.project}
                  score={candidate.score}
              />
          ))}
        </div>

      </div>
  );
}

export default App;