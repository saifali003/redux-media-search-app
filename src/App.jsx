// import { fetchGIF, fetchPhotos, fetchVideos } from "./api/mediaApi";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";
import Navbar from "./componente/Navbar";
export default function App() {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-gray-900 via-gray-950 to-black text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collection" element={<CollectionPage />} />
        </Routes>
      </div>
    </div>
  )
}