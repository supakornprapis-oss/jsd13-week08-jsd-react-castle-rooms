import Hall from "./05_Hall";

export default function Room(props) {
  return (
    <div className="w-full bg-emerald-500 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Room</h2>
      <Hall {...props} />
    </div>
  );
}