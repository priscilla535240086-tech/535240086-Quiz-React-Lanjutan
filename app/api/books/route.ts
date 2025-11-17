import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET - Ambil semua buku
export async function GET() {
  try {
    const books = await prisma.book.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(books);
  } catch (error) {
    console.error("GET ERROR:", error);

    return NextResponse.json(
      { error: "Gagal mengambil data buku" },
      { status: 500 }
    );
  }
}

// POST - Tambah buku
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, author, year, genre, rating, description } = body;

    if (!title || !author || !year || !genre || !rating || !description) {
      return NextResponse.json(
        { error: "Semua field harus diisi" },
        { status: 400 }
      );
    }

    const book = await prisma.book.create({
      data: {
        title,
        author,
        year: Number(year),
        genre,
        rating: Number(rating),
        description,
      },
    });

    return NextResponse.json(book, { status: 201 });
  } catch (error) {
    console.error("POST ERROR:", error);

    return NextResponse.json(
      { error: "Gagal menambah buku" },
      { status: 500 }
    );
  }
}
