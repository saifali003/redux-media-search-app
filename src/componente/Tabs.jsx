import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../feature/searchSlice";
export default function Tabs() {
    const tabs = ["photos", "videos", "gif"];
    const dispatch = useDispatch();
    const activeTab = useSelector((state) => state.search.activeTab);
    return (
        <div className="flex justify-center gap-4 py-6 flex-wrap">
            {
                tabs.map((tab, index) => (
                    <button
                        key={index}
                        className={`px-6 py-2 rounded-full font-medium uppercase tracking-wide transition-all duration-300 
                    ${activeTab == tab
                                ? "bg-blue-600 shadow-lg scale-105"
                                : "bg-gray-700 hover:bg-gray-600"}
                    active:scale-95`}
                        onClick={() => dispatch(setActiveTabs(tab))}
                    >
                        {tab}
                    </button>
                ))
            }
        </div>
    )
}