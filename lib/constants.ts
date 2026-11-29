export const ROLES = ["customer", "owner", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const CATEGORIES = [
  "construction",
  "photography",
  "vehicles",
  "agriculture",
  "electronics",
  "event",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const RENTAL_TYPES = ["daily", "weekly", "monthly"] as const;
export type RentalType = (typeof RENTAL_TYPES)[number];

export type EquipmentStatus = "pending" | "approved" | "rejected";
export type BookingStatus =
  | "pending"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled";
export type PaymentStatus = "unpaid" | "paid" | "refunded" | "failed";

export const CATEGORY_LABELS: Record<Category, string> = {
  construction: "Construction Equipment",
  photography: "Photography Equipment",
  vehicles: "Vehicles & Transportation",
  agriculture: "Agriculture Equipment",
  electronics: "Electronics",
  event: "Event Equipment",
};

export const RENTAL_TYPE_LABELS: Record<RentalType, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  active: "Active",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const RENTAL_TYPE_SUFFIX: Record<RentalType, string> = {
  daily: "/day",
  weekly: "/week",
  monthly: "/month",
};

export const CURRENCY = "USD";
export const CURRENCY_SYMBOL = "$";

export const SORT_OPTIONS = [
  { value: "newest", label: "Recently added" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

export const MAIN_NAV = [
  { href: "/", label: "Home" },
  { href: "/equipment", label: "All Equipment" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const DASHBOARD_NAV: Record<
  Role,
  { href: string; label: string }[]
> = {
  customer: [
    { href: "/dashboard/customer/rentals", label: "My Rentals" },
    { href: "/dashboard/customer/favorites", label: "Favorites" },
    { href: "/dashboard/customer/profile", label: "Profile" },
  ],
  owner: [
    { href: "/dashboard/owner", label: "Overview" },
    { href: "/dashboard/owner/add-equipment", label: "Add Equipment" },
    { href: "/dashboard/owner/equipment", label: "My Equipment" },
    { href: "/dashboard/owner/rentals", label: "My Equipment Rental" },
    { href: "/dashboard/owner/profile", label: "My Profile" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/users", label: "All Users" },
    { href: "/dashboard/admin/equipment", label: "All Equipment" },
    { href: "/dashboard/admin/rentals", label: "All Rentals" },
    { href: "/dashboard/admin/profile", label: "My Profile" },
  ],
};

export const DASHBOARD_HOME: Record<Role, string> = {
  customer: "/dashboard/customer/rentals",
  owner: "/dashboard/owner",
  admin: "/dashboard/admin",
};
