import Room from "./04_Room";

export default function Chamber(props) {
  return (
    <div className="w-full bg-amber-400 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Chamber</h2>
      <Room {...props} />
    </div>
  );
}