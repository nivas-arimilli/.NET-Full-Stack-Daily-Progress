export type MovieStatus = 'Now Showing' | 'Coming Soon' | 'Housefull';
export interface Movie {
  id: number; name: string; poster: string; language: string; genre: string; description: string;
  releaseDate: string; duration: number; ticketPrice: number; discount: number; rating: number;
  availableSeats: number; totalSeats: number; status: MovieStatus; showTimings: string[];
}
