import { NextResponse } from 'next/server';
import { PortfolioService } from '@/services/portfolio.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await PortfolioService.getFullPortfolioData();
    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Error fetching portfolio data from Supabase:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Error al consultar la base de datos de Supabase',
      },
      { status: 500 }
    );
  }
}
