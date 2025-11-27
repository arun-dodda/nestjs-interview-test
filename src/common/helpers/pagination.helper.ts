import { PaginatedResponse } from '../dto/pagination.dto';

/**
 * Helper function to create a paginated response
 */
export function createPaginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  limit: number,
): PaginatedResponse<T> {
  const totalPages = Math.ceil(total / limit);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages,
    },
  };
}

/**
 * Calculate skip value for pagination
 */
export function getSkipValue(page: number, limit: number): number {
  return (page - 1) * limit;
}

