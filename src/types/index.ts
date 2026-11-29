export type Condition = "new" | "used";

export type Product = {
  id: string;
  name: string;
  model: string;
  condition: Condition;
  storage: string;
  color: string;
  colorHex: string;
  price: number;
  originalPrice?: number;
  batteryHealth?: number;
  stock: number;
  image: string;
  images: string[];
  description: string;
  specs: Record<string, string>;
  year: number;
  featured?: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type ShippingDetails = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
};

export type OrderLine = {
  productId: string;
  name: string;
  model: string;
  storage: string;
  color: string;
  condition: Condition;
  quantity: number;
  price: number;
};

export type StoredOrder = {
  id: string;
  paypalOrderId?: string;
  method: "paypal" | "card";
  createdAt: string;
  items: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  customer?: ShippingDetails;
};
