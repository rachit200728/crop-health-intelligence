import axios from 'axios';

export function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        if (!error.response) {
            return "Can't reach the server. Make sure the backend is running.";
        }
        if (error.response.status === 404) {
            return 'That item no longer exists.';
        }
        if (error.response.status === 413) {
            return 'That image is too large. Please use one under 5 MB.';
        }
        if (error.response.status === 415) {
            return 'Unsupported file. Please upload a JPG, PNG or WebP image.';
        }
        if (error.response.status === 422) {
            return 'The server rejected those values. Please check them.';
        }
    }
    return 'Something went wrong. Please try again.';
}