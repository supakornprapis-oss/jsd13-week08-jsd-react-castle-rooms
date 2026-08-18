import Nook from "./08_Nook";

export default function Gallery(props) {
  return (
    <div className="w-full bg-indigo-500 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Gallery</h2>
      <Nook {...props} />
    </div>
  );
}