import { useDispatch } from "react-redux";
import { removeCollection } from "../feature/collectionSlice";
export default function CollectionCard({ item }) {
    const dispatch = useDispatch();
    const removeFromCollection = (item) => {
        dispatch(removeCollection(item.id));
    };
    return (
        <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="h-52 overflow-hidden">
                {item.type === "photo" && (
                    <img src={item.src} className="h-full w-full object-cover" />
                )}
                {item.type === "video" && (
                    <video autoPlay loop muted src={item.src} className="h-full w-full object-cover" />
                )}
                {item.type === "gif" && (
                    <img src={item.src} className="h-full w-full object-cover" />
                )}
            </div>
            <div className="p-4 flex flex-col gap-3">
                <h1 className="text-sm text-gray-300 truncate whitespace-nowrap overflow-hidden">
                    {item.title}
                </h1>
                <button
                    onClick={() => removeFromCollection(item)}
                    className="bg-red-500 hover:bg-red-600 py-2 rounded-lg text-sm transition active:scale-95"
                >
                    Remove
                </button>
            </div>
        </div>
    );
}