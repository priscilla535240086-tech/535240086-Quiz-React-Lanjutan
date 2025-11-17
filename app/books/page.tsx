"use client";
import { useEffect, useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: string;
  rating: number;
  description: string;
};

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      const res = await fetch("/api/books");
      const data = await res.json(); // FIX

      if (Array.isArray(data)) {
        setBooks(data);
      } else {
        console.error("API tidak mengembalikan array:", data);
        setBooks([]);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Daftar Buku</h1>

      {books.length === 0 && <p>Tidak ada data buku.</p>}

      {books.map((book) => (
        <div key={book.id}>
          <h2>{book.title}</h2>
          <p>{book.author}</p>
          <p>{book.year}</p>
          <p>{book.genre}</p>
          <p>{book.rating}</p>
          <p>{book.description}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
