import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

export default function SecretRoom({ question, answer, handleAnswer, gameStep, onRescue }) {
  const [prisoner, setPrisoner] = useState(null);
  const [isPodArrived, setIsPodArrived] = useState(false);
  const [hasEnteredPod, setHasEnteredPod] = useState(false);
  const [hasEscaped, setHasEscaped] = useState(false);

  const podPokemon = [
    { id: 25, name: "Pikachu" },
    { id: 1, name: "Bulbasaur" },
    { id: 4, name: "Charmander" },
    { id: 7, name: "Squirtle" },
  ];

  useEffect(() => {
    async function fetchRandomPrisoner() {
      const randomId = Math.floor(Math.random() * 151) + 1;
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const data = await response.json();
        setPrisoner(data);
      } catch (error) {
        setPrisoner({ id: 143, name: "snorlax" });
      }
    }
    fetchRandomPrisoner();
  }, []);

  const getPrisonerImage = () => {
    if (prisoner?.sprites?.front_default) return prisoner.sprites.front_default;
    if (prisoner?.id) return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${prisoner.id}.png`;
    return "";
  };

  const currentPodList = hasEnteredPod && prisoner
    ? [...podPokemon, { id: prisoner.id, name: prisoner.name, isSaved: true }]
    : podPokemon;

  const handleTransport = () => {
    setHasEscaped(true);
    confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
    if (onRescue && prisoner) onRescue(prisoner);
  };

  return (
    <div className="bg-[#1e293b] w-full p-6 text-white flex flex-col items-center gap-y-4">
      <h3 className="text-2xl font-bold mb-2">SecretRoom</h3>

      {hasEscaped ? (
        <div className="flex flex-col items-center my-8 text-center gap-y-2">
          <p className="text-emerald-400 font-bold text-3xl">The prisoner has escaped!</p>
          <p className="text-slate-400 text-lg">The Secret Room is empty.</p>
        </div>
      ) : (
        <>
          <div className="border-2 border-red-400 bg-[#1e293b] rounded-2xl p-6 flex flex-col items-center w-72 shadow-lg">
            <p className="text-red-400 font-bold mb-3 text-lg">
              {hasEnteredPod ? "Entering the pod..." : "A prisoner is trapped here!"}
            </p>
            {prisoner ? (
              <>
                <img
                  src={getPrisonerImage()}
                  alt={prisoner.name}
                  className={`w-24 h-24 object-contain my-2 transition-opacity duration-300 ${hasEnteredPod ? "opacity-30" : "opacity-100"
                    }`}
                />
                <span className={`capitalize text-lg font-medium mt-1 ${hasEnteredPod ? "text-slate-500" : "text-slate-300"}`}>
                  {prisoner.name}
                </span>
              </>
            ) : (
              <p className="text-gray-400 my-8">Loading prisoner...</p>
            )}
          </div>

          {/* แสดงปุ่มสีม่วงเมื่อ gameStep เปลี่ยนเป็น 'podReady' */}
          {gameStep === "podReady" && (
            <>
              {!isPodArrived ? (
                <div className="flex flex-col items-center gap-2 my-2">
                  <p className="text-purple-300 text-sm">
                    You sense something waiting just outside...
                  </p>
                  <button
                    onClick={() => setIsPodArrived(true)}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 px-6 rounded-md text-base shadow-md transition cursor-pointer"
                  >
                    Call the Pod!
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 my-2 w-full max-w-md">
                  <div className="border-2 border-yellow-400 rounded-2xl p-4 w-full flex flex-col items-center bg-[#1e293b]">
                    <p className="text-yellow-300 font-bold mb-4 text-base">
                      The Escape Pod is here!
                    </p>
                    <div className="flex flex-row justify-center items-center gap-6">
                      {currentPodList.map((poke, index) => (
                        <div key={`${poke.id}-${index}`} className="flex flex-col items-center">
                          <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`}
                            alt={poke.name}
                            className="w-12 h-12 object-contain"
                          />
                          <span className={`capitalize text-xs mt-1 ${poke.isSaved ? "text-yellow-300 font-semibold" : "text-slate-300"}`}>
                            {poke.name} {poke.isSaved && "✓"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {!hasEnteredPod ? (
                    <button
                      onClick={() => setHasEnteredPod(true)}
                      className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-6 rounded-md text-base shadow-md transition cursor-pointer"
                    >
                      Enter the Pod!
                    </button>
                  ) : (
                    <button
                      onClick={handleTransport}
                      className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2.5 px-6 rounded-md text-base shadow-md transition cursor-pointer"
                    >
                      Transport Outside!
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </>
      )}

      <p className="text-purple-300">
        Message from outside: <span className="text-yellow-300">{question || "Waiting for a message..."}</span>
      </p>

      <textarea
        value={answer}
        onChange={handleAnswer}
        className="bg-white text-black rounded px-3 py-2 w-full max-w-xs"
        placeholder="Type your reply here..."
      />

      <p className="text-emerald-400">
        Your reply: <span className="text-yellow-300">{answer || "..."}</span>
      </p>
    </div>
  );
}