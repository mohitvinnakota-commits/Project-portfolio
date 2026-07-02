export interface Film {
  id: string;
  title: string;
  category: string;
  duration: string;
  src: string;
  date: string;
}

export const films: Film[] = [
  { id: "1", title: "The Quiet Frame", category: "Creative", duration: "2:34", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-12-01" },
  { id: "2", title: "After Midnight", category: "Short Film", duration: "1:45", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-11-15" },
  { id: "3", title: "Fading Echoes", category: "Travel", duration: "3:12", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-10-20" },
  { id: "4", title: "Still Movement", category: "Documentary", duration: "2:01", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-09-10" },
  { id: "5", title: "Soft Grain", category: "Creative", duration: "1:28", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-08-05" },
  { id: "6", title: "Vanishing Point", category: "Travel", duration: "2:55", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-07-22" },
  { id: "7", title: "Golden Hour", category: "Commercial", duration: "1:52", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-06-14" },
  { id: "8", title: "Urban Silence", category: "Documentary", duration: "3:40", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-05-30" },
  { id: "9", title: "Light & Shadow", category: "Creative", duration: "2:18", src: "https://framerusercontent.com/assets/placeholder.mp4", date: "2024-04-18" },
];
