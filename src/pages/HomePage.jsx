import { useSelector } from "react-redux";
import ResultGrid from "../componente/ResultGrid";
import SearchBar from "../componente/SearchBar";
import Tabs from "../componente/Tabs";
import { store } from "../app/store";
export default function HomePage() {
    const { query } = useSelector((store) => store.search);
    return (
        <div>
            <SearchBar />
            {
                query !== "" ? (
                    <>
                        <Tabs />
                        <ResultGrid />
                    </>
                ) : (
                    <p className="text-center text-gray-400 mt-20 text-lg">
                        Search something to get started 🚀
                    </p>
                )
            }
        </div>
    )
}