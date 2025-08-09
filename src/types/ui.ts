export interface LoadingState {
  isLoading: boolean;
  message?: string;
}

export interface ErrorState {
  hasError: boolean;
  message?: string;
}

export interface NotificationState {
  type: 'success' | 'error' | 'info';
  message: string;
  visible: boolean;
}

export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: 'date' | 'amount' | 'category' | 'description';
  order: SortOrder;
}