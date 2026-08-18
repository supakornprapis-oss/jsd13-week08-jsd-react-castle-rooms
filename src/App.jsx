import { useState } from "react";
import Castle from "./components/01_Castle"; // ปรับ path ตามจริง เช่น ./components/01_Castle

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [rescuedPrisoner, setRescuedPrisoner] = useState(null);

  // สถานะเกม: 'start' -> 'help' -> 'calling' -> 'building' -> 'podReady'
  const [gameStep, setGameStep] = useState("start");
  const [buildingProgress, setBuildingProgress] = useState(0);

  const defaultPod = [
    { id: 25, name: "Pikachu" },
    { id: 1, name: "Bulbasaur" },
    { id: 4, name: "Charmander" },
    { id: 7, name: "Squirtle" },
  ];

  const podList = rescuedPrisoner
    ? [...defaultPod, { id: rescuedPrisoner.id, name: rescuedPrisoner.name, isSaved: true }]
    : defaultPod;

  // ตรวจสอบการพิมพ์ help
  const handleAnswerChange = (e) => {
    const val = e.target.value;
    setAnswer(val);
    if (val.trim().toLowerCase() === "help" && gameStep === "start") {
      setGameStep("help");
    }
  };

  // กดปุ่มสีฟ้า Call for Reinforcements!
  const handleCallReinforcements = () => {
    setGameStep("calling");
  };

  // กดปุ่มสีเขียว Build Escape Pod!
  const handleBuildPod = () => {
    setGameStep("building");
    setBuildingProgress(0);

    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      if (current >= 100) {
        setBuildingProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setGameStep("podReady");
        }, 500);
      } else {
        setBuildingProgress(current);
      }
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#1e293b] text-white flex flex-col items-center">
      {/* ส่วนบน: Outside the Castle */}
      <div className="w-full p-6 flex flex-col items-center gap-y-3 relative">
        <h1 className="text-3xl font-bold text-yellow-400">Outside the Castle</h1>

        {/* 1. รูปที่ 1 & 3: มีแค่ Pikachu */}
        {(gameStep === "start" || gameStep === "help") && (
          <>
            <p className="text-slate-300">Pokemon outside:</p>
            <div className="flex flex-col items-center my-2">
              <img
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
                alt="Pikachu"
                className="w-14 h-14 object-contain"
              />
              <span className="text-slate-300 text-sm mt-1">Pikachu</span>
            </div>

            {/* รูปที่ 3: ปุ่มสีฟ้า */}
            {gameStep === "help" && (
              <div className="flex flex-col items-center gap-2 my-2">
                <p className="text-yellow-400 font-bold">Help signal received from inside!</p>
                <button
                  onClick={handleCallReinforcements}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-6 rounded-lg text-lg shadow-md transition cursor-pointer"
                >
                  Call for Reinforcements!
                </button>
              </div>
            )}
          </>
        )}

        {/* 2. รูปที่ 4: แสดง 4 ตัว + ปุ่มสีเขียว */}
        {gameStep === "calling" && (
          <>
            <p className="text-slate-300">Pokemon outside:</p>
            <div className="flex flex-row justify-center items-center gap-6 my-2">
              {defaultPod.map((poke) => (
                <div key={poke.id} className="flex flex-col items-center">
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`}
                    alt={poke.name}
                    className="w-12 h-12 object-contain"
                  />
                  <span className="text-slate-300 text-xs mt-1">{poke.name}</span>
                </div>
              ))}
            </div>
            <button
              onClick={handleBuildPod}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-lg text-xl shadow-md transition cursor-pointer my-2"
            >
              Build Escape Pod!
            </button>
          </>
        )}

        {/* 3. รูปที่ 5: หน้าจอแถบโหลดสีเหลือง */}
        {gameStep === "building" && (
          <div className="my-8 w-full max-w-sm border-2 border-yellow-400 rounded-2xl p-6 bg-[#1e293b] flex flex-col items-center shadow-2xl">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Building Escape Pod...</h3>
            <div className="w-full bg-slate-700 rounded-full h-6 overflow-hidden p-0.5">
              <div
                className="bg-yellow-400 h-full rounded-full transition-all duration-200"
                style={{ width: `${buildingProgress}%` }}
              ></div>
            </div>
            <p className="text-2xl font-bold text-white mt-4">{buildingProgress}%</p>
          </div>
        )}

        {/* 4. รูปที่ 6: สร้างเสร็จ มีกรอบสีเหลืองล้อมรอบ 4 ตัว */}
        {(gameStep === "podReady" || rescuedPrisoner) && (
          <>
            <p className="text-slate-300">All aboard the Escape Pod!</p>
            <div className="border-2 border-yellow-400 rounded-2xl p-4 w-full max-w-md flex flex-col items-center bg-[#1e293b] shadow-lg my-2">
              <div className="flex flex-row justify-center items-center gap-6">
                {podList.map((poke, index) => (
                  <div key={`${poke.id}-${index}`} className="flex flex-col items-center">
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${poke.id}.png`}
                      alt={poke.name}
                      className="w-12 h-12 object-contain"
                    />
                    <span
                      className={`capitalize text-xs mt-1 ${poke.isSaved ? "text-yellow-300 font-semibold" : "text-slate-300"
                        }`}
                    >
                      {poke.name} {poke.isSaved && "✓"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {rescuedPrisoner && (
              <p className="text-2xl font-bold text-yellow-400 mt-1 capitalize">
                {rescuedPrisoner.name} has been rescued!
              </p>
            )}
          </>
        )}

        {/* ส่วนรับส่งข้อความ */}
        <p className="text-purple-300 mt-2">
          Message to the Secret Room:{" "}
          <span className="text-yellow-300">{question ? question : "Waiting..."}</span>
        </p>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Type your message here..."
          className="bg-white text-black rounded px-3 py-2 w-full max-w-xs h-20"
        />

        <p className="text-emerald-400">
          Reply from the Secret Room:{" "}
          <span className="text-yellow-300">{answer ? answer : "Waiting for a reply..."}</span>
        </p>
      </div>

      {/* ส่วน Castle */}
      <Castle
        question={question}
        answer={answer}
        handleAnswer={handleAnswerChange}
        gameStep={gameStep}
        onRescue={(prisoner) => setRescuedPrisoner(prisoner)}
      />
    </div>
  );
}