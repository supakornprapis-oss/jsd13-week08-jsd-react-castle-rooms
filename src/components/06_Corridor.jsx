import Gallery from "./07_Gallery";

export default function Corridor(props) {
  return (
    <div className="w-full bg-blue-500 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Corridor</h2>
      <Gallery {...props} />
    </div>
  );
}