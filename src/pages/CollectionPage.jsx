import { useSelector } from "react-redux";
import CollectionCard from "../componente/CollectionCard";
import { useDispatch } from "react-redux";
import { clearCollection } from "../feature/collectionSlice";
export default function CollectionPage() {
    const collections = useSelector(state => state.collection.items);
    const dispatch = useDispatch();
    const clearAll = () => {
        dispatch(clearCollection());
    }
    return (
        <div className="py-6">

            {
                collections.length > 0 ? (
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-semibold text-gray-300">
                            Your Collections
                        </h2>
                        <button
                            onClick={clearAll}
                            className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg transition active:scale-95"
                        >
                            Clear All
                        </button>
                    </div>
                ) : (
                    <h2 className="text-center text-gray-400 text-lg mt-10">
                        Your Collection is Empty
                    </h2>
                )
            }
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {
                    collections.map((item, index) => (
                        <CollectionCard key={index} item={item} />
                    ))
                }
            </div>
        </div>
    )
}