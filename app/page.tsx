'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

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
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .home-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        .info-box {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 15px;
          color: white;
        }
        .btn-main {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          padding: 15px 40px;
          font-size: 18px;
          font-weight: 600;
          border-radius: 50px;
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
          transition: all 0.3s ease;
        }
        .btn-main:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
        }
        .book-icon {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
      
      <div className="min-vh-100 d-flex align-items-center py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-9 col-lg-8">
              <div className="home-card card border-0">
                <div className="card-body text-center p-5">
                  <div className="mb-4">
                    <i className="bi bi-book-fill book-icon" style={{ fontSize: '5rem' }}></i>
                  </div>
                  <h1 className="card-title mb-2" style={{ fontSize: '2.5rem', fontWeight: '700', color: '#667eea' }}>
                    Aplikasi Daftar Buku Favorit
                  </h1>
                  <p className="text-muted mb-4" style={{ fontSize: '1.1rem' }}>
                    Kelola koleksi buku favorit Anda dengan mudah dan menyenangkan
                  </p>
                  
                  <div className="info-box mb-4 p-4">
                    <h5 className="mb-3" style={{ fontWeight: '600' }}>📋 Informasi Mahasiswa</h5>
                    <div className="row text-start">
                      <div className="col-md-4 mb-2">
                        <strong>Nama:</strong>
                        <p className="mb-0">[Priscilla Rebekah Tedja]</p>
                      </div>
                      <div className="col-md-4 mb-2">
                        <strong>NIM:</strong>
                        <p className="mb-0">[535240086]</p>
                      </div>
                      <div className="col-md-4 mb-2">
                        <strong>Topik:</strong>
                        <p className="mb-0">Buku Favorit</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="row text-center">
                      <div className="col-4">
                        <div className="p-3">
                          <i className="bi bi-plus-circle-fill" style={{ fontSize: '2.5rem', color: '#667eea' }}></i>
                          <p className="mt-2 mb-0" style={{ fontSize: '0.9rem', color: '#666' }}>Tambah Buku</p>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="p-3">
                          <i className="bi bi-eye-fill" style={{ fontSize: '2.5rem', color: '#764ba2' }}></i>
                          <p className="mt-2 mb-0" style={{ fontSize: '0.9rem', color: '#666' }}>Lihat Detail</p>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="p-3">
                          <i className="bi bi-trash-fill" style={{ fontSize: '2.5rem', color: '#f093fb' }}></i>
                          <p className="mt-2 mb-0" style={{ fontSize: '0.9rem', color: '#666' }}>Hapus Buku</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    className="btn btn-primary btn-main text-white"
                    onClick={() => router.push('/books')}
                  >
                    🚀 Mulai Sekarang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}