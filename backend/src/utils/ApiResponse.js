/**
 * Standardized API JSON response wrapper.
 */
export class ApiResponse {
  constructor(statusCode, data = null, message = 'Success') {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    if (data !== null && data !== undefined) {
      Object.assign(this, data);
    }
  }
}
