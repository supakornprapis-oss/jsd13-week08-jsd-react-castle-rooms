import SecretRoom from "./09_SecretRoom";

export default function Nook(props) {
  return (
    <div className="w-full bg-purple-500 px-4 pt-2 pb-0 flex flex-col items-center">
      <h2 className="text-white font-bold text-sm mb-1">Nook</h2>
      <SecretRoom {...props} />
    </div>
  );
}