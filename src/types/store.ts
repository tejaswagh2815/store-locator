export type StoreType = "Flagship" | "Franchise" | "Service";

export interface Store {
  id: number;
  name: string;
  type: StoreType;
  lat: number;
  lng: number;
}
