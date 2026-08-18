import Chamber from "./03_Chamber";

export default function Tower(props) {
  return (
    <div className="w-full bg-orange-500 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Tower</h2>
      <Chamber {...props} />
    </div>
  );
}