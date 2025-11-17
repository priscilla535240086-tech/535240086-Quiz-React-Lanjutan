"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

interface Book {
  id: string;
  title: string;
  author: string;
  year: string;
  genre: string;
  rating: string;
  description: string;
}

export default function BookDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedBooks = localStorage.getItem("favoriteBooks");
    // ambil id dengan aman (params bisa undefined)
    const id = (params as { id?: string })?.id;
    if (savedBooks && id) {
      const books: Book[] = JSON.parse(savedBooks);
      const foundBook = books.find((b) => b.id === id);
      setBook(foundBook || null);
    } else {
      setBook(null);
    }
    setLoading(false);
  }, [params]);

  const handleDelete = () => {
    if (!book) return;

    if (confirm("Yakin ingin menghapus buku ini?")) {
      const savedBooks = localStorage.getItem("favoriteBooks");
      if (savedBooks) {
        const books: Book[] = JSON.parse(savedBooks);
        const updatedBooks = books.filter((b) => b.id !== book.id);

        if (updatedBooks.length === 0) {
          localStorage.removeItem("favoriteBooks");
        } else {
          localStorage.setItem("favoriteBooks", JSON.stringify(updatedBooks));
        }
      }
      router.push("/books");
    }
  };

  if (loading) {
    return (
      <>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <style>{`
          body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
          }
        `}</style>
        <div className="container py-5">
          <div className="text-center">
            <div
              className="spinner-border text-white"
              role="status"
              style={{ width: "3rem", height: "3rem" }}
            >
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-white mt-3">Memuat data buku...</p>
          </div>
        </div>
      </>
    );
  }

  if (!book) {
    return (
      <>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <style>{`
          body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
          }
          .alert-custom {
            background: rgba(255, 255, 255, 0.95);
            border: none;
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          }
          .btn-back {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border: none;
            border-radius: 10px;
            padding: 12px 30px;
            color: white;
            font-weight: 600;
          }
        `}</style>
        <div className="container py-5">
          <div className="alert-custom text-center">
            <i
              className="bi bi-exclamation-triangle-fill text-danger"
              style={{ fontSize: "4rem" }}
            ></i>
            <h3 className="mt-3 mb-4" style={{ color: "#667eea" }}>
              Buku tidak ditemukan
            </h3>
            <button className="btn btn-back" onClick={() => router.push("/books")}>
              ← Kembali ke Daftar Buku
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.0/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />
      <style>{`
        body {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .detail-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          border: none;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        .detail-card .card-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 20px 20px 0 0 !important;
          padding: 25px;
        }
        .btn-back-outline {
          border: 2px solid white;
          color: white;
          border-radius: 10px;
          padding: 10px 25px;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        .btn-back-outline:hover {
          background: white;
          color: #667eea;
          transform: translateY(-2px);
        }
        .book-title-detail {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
          font-size: 2.2rem;
        }
        .info-box {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          border-radius: 15px;
          padding: 20px;
          margin-bottom: 15px;
        }
        .info-label {
          color: #667eea;
          font-weight: 700;
          font-size: 0.95rem;
          margin-bottom: 5px;
        }
        .info-value {
          color: #333;
          font-size: 1.1rem;
          font-weight: 600;
        }
        .badge-rating-large {
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
          color: #333;
          padding: 12px 25px;
          border-radius: 30px;
          font-weight: 700;
          font-size: 1.3rem;
        }
        .description-box {
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
          border-radius: 15px;
          padding: 25px;
        }
        .btn-primary-custom {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 10px;
          padding: 12px 30px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-primary-custom:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
        }
        .btn-danger-custom {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          border: none;
          border-radius: 10px;
          padding: 12px 30px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-danger-custom:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(245, 87, 108, 0.4);
        }
      `}</style>

      <div className="min-vh-100 py-4">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-8">
              <button className="btn btn-back-outline mb-4" onClick={() => router.push("/books")}>
                <i className="bi bi-arrow-left me-2"></i>
                Kembali ke Daftar Buku
              </button>

              <div className="card detail-card">
                <div className="card-header text-white">
                  <h3 className="mb-0" style={{ fontWeight: "700" }}>
                    <i className="bi bi-book-fill me-2"></i>
                    Detail Buku
                  </h3>
                </div>
                <div className="card-body p-4 p-md-5">
                  <h2 className="book-title-detail mb-4">{book.title}</h2>

                  <div className="row mb-4">
                    <div className="col-md-6 mb-3">
                      <div className="info-box">
                        <div className="info-label">Penulis</div>
                        <div className="info-value">{book.author}</div>
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <div className="info-box">
                        <div className="info-label">Tahun Terbit</div>
                        <div className="info-value">{book.year}</div>
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <div className="info-box">
                        <div className="info-label">Genre</div>
                        <div className="info-value">{book.genre}</div>
                      </div>
                    </div>

                    <div className="col-md-6 mb-3 d-flex align-items-center justify-content-center">
                      <div className="badge-rating-large">{book.rating}</div>
                    </div>
                  </div>

                  <div className="description-box mb-4">
                    <h5 style={{ fontWeight: 700, marginBottom: 10 }}>Deskripsi</h5>
                    <p style={{ margin: 0 }}>{book.description}</p>
                  </div>

                  <div className="d-flex gap-3">
                    <button className="btn btn-primary-custom" onClick={() => router.push("/books")}>
                      Kembali
                    </button>
                    <button className="btn btn-danger-custom" onClick={handleDelete}>
                      Hapus Buku
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
