import { useEffect } from "react";
import { fetchPhotos, fetchVideos, fetchGIF } from "../api/mediaApi";
import { store } from "../app/store";
import { setQuery, setLoading, setError, setResults } from "../feature/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";
export default function ResultGrid() {
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search);
    const dispatch = useDispatch();
    useEffect(() => {
        if (!query) {
            return;
        }
        const getData = async () => {
            try {
                dispatch(setLoading());
                let data = []
                if (activeTab == "photos") {
                    let response = await fetchPhotos(query);
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: "photo",
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                    }));
                }
                if (activeTab == "videos") {
                    let response = await fetchVideos(query);
                    data = response.videos.map((item) => ({
                        id: item.id,
                        type: "video",
                        title: item.user.name || "video",
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                    }));
                }
                if (activeTab == "gif") {
                    let response = await fetchGIF(query);
                    data = response.data.data.map((item) => ({
                        id: item.id,
                        type: "gif",
                        title: item.title || "GIF",
                        thumbnail: item.images.downsized_medium.url,
                        src: item.images.original.url,
                    }));
                }
                dispatch(setResults(data));
            } catch (err) {
                dispatch(setError(err.message));
            }
        }
        getData();
    }, [query, activeTab]);

    if (error) {
        return <h1>Error</h1>
    }
    if (loading) {
        return <h1>loading...</h1>
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 pb-10">
            {
                results.map((item, index) => (
                    <ResultCard key={index} item={item} />
                ))
            }
        </div>
    )
}