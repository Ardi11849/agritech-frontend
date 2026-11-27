import { get, post, del } from '@/modules/core/api/axios';
import {
  DailyReadingItem,
  CreateDailyReadingPayload,
  SessionOverviewItem,
  SessionDailyReadingsResponse,
  UnreportedSessionItem,
} from '../types';

interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

interface SessionsListResponse {
  kpi: unknown;
  items: SessionOverviewItem[];
}

interface UnreportedTodayResponse {
  evaluation_date: string;
  total_active_sessions: number;
  reported_count: number;
  unreported_count: number;
  unreported_sessions: Array<{
    id: string;
    session_name: string;
    plant_name: string;
    location_name: string;
    installation_name: string | null;
    growth_info: {
      hst: number;
      phase: string;
    };
  }>;
}

/**
 * 1. Mengambil daftar sesi aktif beserta status pelaporan hari ini
 * Menggunakan endpoint resmi: GET /api/v1/sessions?status=Active
 */
export const getSessionsOverview = async (): Promise<SessionOverviewItem[]> => {
  const response = await get<ApiResponse<SessionsListResponse>>('/api/v1/sessions?status=Active');
  return response.data?.items || [];
};

/**
 * 2. Mengambil daftar sesi aktif yang belum lapor hari ini
 * Mengurai field `unreported_sessions` dari response data BE
 */
export const getUnreportedToday = async (): Promise<UnreportedSessionItem[]> => {
  const response = await get<ApiResponse<UnreportedTodayResponse>>('/api/v1/daily-readings/unreported-today');
  const items = response.data?.unreported_sessions || [];
  return items.map((item) => ({
    session_id: item.id,
    session_name: item.session_name,
    plant_name: item.plant_name,
    location_name: item.location_name,
    installation_name: item.installation_name || '-',
    current_hst: item.growth_info?.hst || 0,
    growth_phase: item.growth_info?.phase || 'VEGETATIF',
  }));
};

/**
 * 3. Mengambil riwayat data harian dan info sesi berdasarkan session ID
 * Menggunakan endpoint resmi: GET /api/v1/sessions/:session_id/daily-readings
 */
export const getReadingsBySessionId = async (
  sessionId: string
): Promise<SessionDailyReadingsResponse> => {
  const response = await get<ApiResponse<SessionDailyReadingsResponse>>(
    `/api/v1/sessions/${sessionId}/daily-readings`
  );
  const data = response.data;
  if (data && Array.isArray(data.readings)) {
    data.readings = data.readings.map((r: DailyReadingItem) => ({
      ...r,
      temperature_c: r.temperature_c ?? r.temp_env ?? 0,
      humidity_percent: r.humidity_percent ?? r.humidity ?? 0,
      water_temp_c: r.water_temp_c ?? r.temp_water,
    }));
  }
  return data;
};

/**
 * 4. Mencatat data pembacaan sensor harian baru
 * Menggunakan endpoint resmi: POST /api/v1/sessions/:session_id/daily-readings
 */
export const createDailyReading = async (
  payload: CreateDailyReadingPayload
): Promise<DailyReadingItem> => {
  const { session_id, ...readingData } = payload;
  const backendBody = {
    reading_date: readingData.reading_date,
    reading_time: readingData.reading_time ? `${readingData.reading_time}:00`.slice(0, 8) : undefined,
    ppm: Number(readingData.ppm),
    ph: Number(readingData.ph),
    temp_env: readingData.temperature_c !== undefined ? Number(readingData.temperature_c) : undefined,
    temp_water: readingData.water_temp_c !== undefined ? Number(readingData.water_temp_c) : undefined,
    humidity: readingData.humidity_percent !== undefined ? Number(readingData.humidity_percent) : undefined,
    mortality_count: readingData.mortality_count !== undefined ? Number(readingData.mortality_count) : 0,
    notes: readingData.notes || undefined,
  };

  const response = await post<ApiResponse<DailyReadingItem>>(
    `/api/v1/sessions/${session_id}/daily-readings`,
    backendBody
  );
  return response.data;
};

/**
 * 5. Menghapus catatan data harian
 * Menggunakan endpoint resmi: DELETE /api/v1/daily-readings/:id
 */
export const deleteDailyReading = async (readingId: string): Promise<void> => {
  await del<ApiResponse<null>>(`/api/v1/daily-readings/${readingId}`);
};
