export type DateRange = [Date, Date];

export interface PaginatedResponse<T>{
    data: T[];
    total: number;
    page: number;
}