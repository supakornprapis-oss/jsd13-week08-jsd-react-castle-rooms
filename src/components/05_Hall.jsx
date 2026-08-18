import Corridor from "./06_Corridor";

export default function Hall(props) {
  return (
    <div className="w-full bg-teal-500 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Hall</h2>
      <Corridor {...props} />
    </div>
  );
}