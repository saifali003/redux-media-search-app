import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../feature/searchSlice";
export default function SearchBar() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();
    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(setQuery(text));
        setText("");
    }
    return (
        <form onSubmit={submitHandler} className="flex gap-4 p-6 justify-center">
            <input
                type="text"
                placeholder="Search images, videos, GIFs..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
                className="w-full max-w-2xl px-5 py-3 rounded-xl bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none text-lg"
            />
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium transition active:scale-95">
                Search
            </button>
        </form>
    );
}