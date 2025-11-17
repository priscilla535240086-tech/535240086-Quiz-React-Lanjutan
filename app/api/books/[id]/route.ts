import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET - Ambil buku berdasarkan ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const book = await prisma.book.findUnique({
      where: {
        id: parseInt(params.id)
      }
    });

    if (!book) {
      return NextResponse.json(
        { error: 'Buku tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json(book);
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal mengambil data buku' },
      { status: 500 }
    );
  }
}

// PUT - Update buku
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, author, year, genre, rating, description } = body;

    const book = await prisma.book.update({
      where: {
        id: parseInt(params.id)
      },
      data: {
        title,
        author,
        year,
        genre,
        rating,
        description
      }
    });

    return NextResponse.json(book);
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal mengupdate buku' },
      { status: 500 }
    );
  }
}

// DELETE - Hapus buku
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.book.delete({
      where: {
        id: parseInt(params.id)
      }
    });

    return NextResponse.json({ message: 'Buku berhasil dihapus' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal menghapus buku' },
      { status: 500 }
    );
  }
}