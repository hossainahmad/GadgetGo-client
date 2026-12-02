import type {
  BookingStatus,
  Category,
  EquipmentStatus,
  PaymentStatus,
  RentalType,
  Role,
} from "./constants";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  phone?: string | null;
  address?: string | null;
  createdAt?: string;
}

export interface OwnerSummary {
  id: string;
  name: string;
  image?: string | null;
  createdAt?: string;
}

export interface Equipment {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: Category;
  location: string;
  price: number;
  rentalType: RentalType;
  quantity: number;
  condition: string;
  brand?: string;
  model?: string;
  images: string[];
  terms?: string;
  status: EquipmentStatus;
  rejectionReason?: string;
  ratingAvg: number;
  reviewCount: number;
  ownerId: string;
  owner?: OwnerSummary | null;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  customerId: string;
  ownerId: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage?: string;
  customer?: OwnerSummary | null;
  owner?: OwnerSummary | null;
  startDate: string;
  endDate: string;
  quantity: number;
  contactNumber: string;
  deliveryAddress: string;
  notes?: string;
  unitPrice: number;
  rentalType: RentalType;
  durationUnits: number;
  subtotal: number;
  serviceFee: number;
  total: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  createdAt: string;
}

export interface Quote {
  unitPrice: number;
  rentalType: RentalType;
  durationUnits: number;
  quantity: number;
  subtotal: number;
  serviceFee: number;
  total: number;
  available: number;
}

export interface BookingPayment {
  id: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  reference: string;
  paidAt: string | null;
}

export interface InvoiceCustomer {
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
}

export interface BookingInvoice {
  item: Booking;
  customer: InvoiceCustomer | null;
  payment: BookingPayment | null;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface FavoriteItem {
  id: string;
  equipment: Equipment;
  createdAt: string;
}

export interface AdminAnalytics {
  totalUsers: number;
  totalOwners: number;
  totalEquipment: number;
  pendingApprovals: number;
  totalBookings: number;
  completedRentals: number;
  totalRevenue: number;
  monthly: { month: string; bookings: number; revenue: number }[];
}

export interface OwnerAnalytics {
  totalEquipment: number;
  activeListings: number;
  completedRentals: number;
  totalEarnings: number;
  monthly: { month: string; bookings: number; earnings: number }[];
}
