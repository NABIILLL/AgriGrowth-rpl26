import { NextRequest, NextResponse } from "next/server";

/**
 * =====================================================================
 * BugPin API Route Template
 * =====================================================================
 * Endpoint: /api/bugpin
 * 
 * Anda dapat menggunakan template route ini jika ingin mengintegrasikan
 * BugPin dengan backend Anda (misal: webhook notifikasi, proxy report,
 * atau integrasi dengan issue tracker / Supabase / Discord / email).
 */

export async function GET(req: NextRequest) {
  try {
    return NextResponse.json({
      status: "ok",
      message: "Template API BugPin berhasil diakses.",
      config: {
        hasApiKey: !!process.env.NEXT_PUBLIC_BUGPIN_API_KEY,
        bugpinUrl: process.env.NEXT_PUBLIC_BUGPIN_URL || "https://bugpin-kdjk-kel6.malaysiawest.cloudapp.azure.com/widget.js",
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { 
        status: "error", 
        message: "Terjadi kesalahan pada server", 
        details: (error as Error).message 
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();

    // Opsional: Cek otentikasi / Secret jika webhook dikirim dari server BugPin
    const secret = req.headers.get("x-bugpin-secret") || process.env.BUGPIN_API_SECRET;

    // TODO: Pasang logika integrasi Anda di sini:
    // Contoh:
    // 1. Simpan tiket bug ke database (Supabase / PostgreSQL)
    // 2. Kirim alert ke webhook Discord / Telegram / Slack
    // 3. Buat issue baru di GitHub / Jira

    console.log("[BugPin Event Received]:", payload);

    return NextResponse.json({
      success: true,
      message: "Laporan BugPin berhasil diterima",
      data: payload,
    });
  } catch (error) {
    return NextResponse.json(
      { 
        status: "error", 
        message: "Gagal memproses data laporan bug", 
        details: (error as Error).message 
      },
      { status: 400 }
    );
  }
}
