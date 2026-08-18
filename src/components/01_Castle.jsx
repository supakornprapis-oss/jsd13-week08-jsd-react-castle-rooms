import Tower from "./02_Tower";

export default function Castle(props) {
  return (
    <div className="w-full bg-red-500 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Castle</h2>
      <Tower {...props} />
    </div>
  );
}