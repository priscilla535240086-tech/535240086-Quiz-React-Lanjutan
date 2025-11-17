'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

interface Book {
  id: number;
  title: string;
  author: string;
  year: string;
  genre: string;
  rating: string;
  description: string;
}

export default function EditBookPage() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: '',
    genre: '',
    rating: '5',
    description: ''
  });

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const response = await fetch(`/api/books/${params.id}`);
      if (response.ok) {
        const book: Book = await response.json();
        setFormData({
          title: book.title,
          author: book.author,
          year: book.year,
          genre: book.genre,
          rating: book.rating,
          description: book.description
        });
      }
    } catch (error) {
      console.error('Error fetching book:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!formData.title || !formData.author || !formData.year || !formData.genre || !formData.description) {
      alert('Mohon isi semua field!');
      return;
    }

    try {
      const response = await fetch(`/api/books/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Buku berhasil diupdate!');
        router.push('/books');
      }
    } catch (error) {
      console.error('Error updating book:', error);
      alert('Gagal mengupdate buku');
    }
  };

  if (loading) {
    return (
      <>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet" />
        <style>{`
          body { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; }
        `}</style>
        <div className="container py-5 text-center">
          <div className="spinner-border text-white" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-white mt-3">Memuat data buku...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.0/font/bootstrap-icons.min.css" rel="stylesheet" />
      <style>{`
        body {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .edit-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          border: none;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        .edit-card .card-header {
          background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
          border-radius: 20px 20px 0 0 !important;
          padding: 25px;
        }
        .btn-back {
          border: 2px solid white;
          color: white;
          border-radius: 10px;
          padding: 10px 25px;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        .btn-back:hover {
          background: white;
          color: #667eea;
          transform: translateY(-2px);
        }
        .btn-update {
          background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
          border: none;
          border-radius: 10px;
          padding: 12px 30px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-update:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(132, 250, 176, 0.4);
        }
        .btn-cancel {
          background: #6c757d;
          border: none;
          border-radius: 10px;
          padding: 12px 30px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .form-control {
          border-radius: 10px;
          border: 2px solid #e0e0e0;
          padding: 12px;
        }
        .form-control:focus {
          border-color: #84fab0;
          box-shadow: 0 0 0 0.2rem rgba(132, 250, 176, 0.25);
        }
      `}</style>

      <div className="min-vh-100 py-4">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <button 
                className="btn btn-back mb-4"
                onClick={() => router.push('/books')}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Kembali ke Daftar
              </button>

              <div className="card edit-card">
                <div className="card-header text-white">
                  <h3 className="mb-0" style={{ fontWeight: '700' }}>
                    <i className="bi bi-pencil-square me-2"></i>
                    Edit Buku
                  </h3>
                </div>
                <div className="card-body p-4 p-md-5">
                                  <div className="mb-3">
                    <label className="form-label">Judul Buku</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Penulis</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.author}
                      onChange={(e) =>
                        setFormData({ ...formData, author: e.target.value })
                      }
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Tahun Terbit</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.year}
                        onChange={(e) =>
                          setFormData({ ...formData, year: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Genre</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.genre}
                        onChange={(e) =>
                          setFormData({ ...formData, genre: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Rating</label>
                    <select
                      className="form-control"
                      value={formData.rating}
                      onChange={(e) =>
                        setFormData({ ...formData, rating: e.target.value })
                      }
                    >
                      <option value="1">⭐ 1</option>
                      <option value="2">⭐ 2</option>
                      <option value="3">⭐ 3</option>
                      <option value="4">⭐ 4</option>
                      <option value="5">⭐ 5</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Deskripsi</label>
                    <textarea
                      className="form-control"
                      rows={4}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    ></textarea>
                  </div>

                  <div className="d-flex justify-content-end gap-3 mt-4">
                    <button
                      className="btn btn-cancel px-4"
                      onClick={() => router.push('/books')}
                    >
                      Batal
                    </button>

                    <button
                      className="btn btn-update px-4"
                      onClick={handleUpdate}
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                </div> {/* END CARD BODY */}
              </div> {/* END CARD */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
