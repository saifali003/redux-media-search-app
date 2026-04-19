import { Link } from "react-router-dom";
export default function Navbar() {
    return (
        <div className="flex justify-between items-center px-8 py-4 backdrop-blur-md bg-white/10 border-b border-gray-700 sticky top-0 z-50">
            <Link to="/" className="text-2xl font-bold tracking-wide text-blue-400">
                Media Search
            </Link>

            <div className="flex items-center gap-6">
                <Link to="/" className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition active:scale-95">
                    Search
                </Link>
                <Link to="/collection" className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition active:scale-95">
                    Collections
                </Link>
            </div>
        </div>
    );
}