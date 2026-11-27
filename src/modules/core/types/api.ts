/**
 * Global API Response envelope standar untuk seluruh komunikasi HTTP ke agritech-api.
 */
export interface ApiResponse<T = unknown> {
  status: number;
  message: string;
  data: T;
  error?: string;
}

export interface ApiPaginatedResponse<T = unknown> {
  status: number;
  message: string;
  data: {
    items: T[];
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
  };
  error?: string;
}
