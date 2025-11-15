import type { Information } from "./Information";

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: Information;
  location: Information;
  image: string;
  episode: string[];
  url: string;
  created: string;
}