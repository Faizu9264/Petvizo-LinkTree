export interface Product {
  id: string;
  name: string;
  url: string;
  image: string;
}

export interface ProfileData {
  username: string;
  displayName: string;
  bio: string;
  profileImage: string;
  products: Product[];
}