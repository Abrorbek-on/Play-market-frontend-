"use client";
import { Share2, Bookmark, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function BookInstall() {
    const { id } = useParams();

    const [books, setBooks] = useState([]);
    const [book, setBook] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/books")
            .then((res) => res.json())
            .then((data) => {
                setBooks(data);
                const foundBook = data.find((b) => String(b.id) === String(id));
                setBook(foundBook || null);
            })
            .catch((err) => console.error(err));
    }, [id]);

    if (!book) {
        return (
            <div className="text-center text-red-500 mt-10 text-lg">
                Book not found
            </div>
        );
    }

    const handleDownload = async () => {
        try {
            const response = await fetch(book.img);
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = `${book.title}.jpg`;
            a.click();

            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Rasmni yuklab bo‘lmadi:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="relative h-[400px] w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
                <img
                    src={book.img}
                    alt={book.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <img
                    src={book.img}
                    alt={book.title}
                    className="w-[70px] h-[70px] rounded-xl ml-[300px] absolute bottom-20"
                />

                <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 flex flex-col gap-6">
                    <h1 className="text-5xl font-bold">{book.title}</h1>
                    <p className="text-green-400 text-lg">{book.author}</p>
                    <p className="text-sm text-gray-300">
                        Published: {book.year || "Unknown Year"}
                    </p>

                    <div className="flex items-center gap-8 mt-4">
                        <div>
                            <p className="font-medium text-2xl">
                                ⭐ {book.rating}
                            </p>
                            <p className="text-gray-400 text-sm">
                                Reader’s Rating
                            </p>
                        </div>
                        <div>
                            <p className="font-medium">${book.newPrice}</p>
                            <p className="text-gray-400 text-sm line-through">
                                ${book.oldPrice}
                            </p>
                        </div>
                        <div>
                            <p className="font-medium">E-book</p>
                            <p className="text-gray-400 text-sm">
                                Digital version
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-6">
                        <button
                            onClick={handleDownload}
                            className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold flex items-center justify-center"
                        >
                            Install
                        </button>
                        <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg">
                            <Share2 size={18} /> Share
                        </button>
                        <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg">
                            <Bookmark size={18} /> Add to wishlist
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-[1200px] mx-auto mt-10 px-6">
                <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg">
                    <BookOpen size={18} /> Read Preview
                </button>
            </div>
        </div>
    );
}
