import { useDispatch } from "react-redux";
import { addCollection } from "../feature/collectionSlice";
export default function ({ item }) {
    const dispatch = useDispatch();
    const addTocollection = (item) => {
        dispatch(addCollection(item));
    };
    return (
        <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="h-52 overflow-hidden">
                {item.type === "photo" && (
                    <img
                        src={item.src}
                        className="h-full w-full object-cover"
                        alt={item.title}
                    />
                )}
                {item.type === "video" && (
                    <video
                        autoPlay
                        loop
                        muted
                        src={item.src}
                        className="h-full w-full object-cover"
                    />
                )}
                {item.type === "gif" && (
                    <img
                        src={item.src}
                        className="h-full w-full object-cover"
                        alt={item.title}
                    />
                )}
            </div>
            <div className="p-4 flex flex-col gap-3">
                <h1 className="text-sm font-medium text-gray-300 truncate whitespace-nowrap overflow-hidden">
                    {item.title}
                </h1>
                <button
                    onClick={() => addTocollection(item)}
                    className="bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm transition active:scale-95"
                >
                    Save
                </button>
            </div>
        </div>
    );
}