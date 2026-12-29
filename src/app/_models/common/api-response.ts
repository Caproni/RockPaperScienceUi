export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  content: T;
  exceptions: unknown[];
}
