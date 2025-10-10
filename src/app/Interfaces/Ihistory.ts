export type Ihistory = Forecast[];

export interface Forecast {
  city: string;
  dateNow: string;
  country: string;
  description: string;
  icon: string;
  visibility: number;
  temp: number;
  feels: number;
  humidity: number;
  speed: number;
}
