export interface Branch {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  mapUrl: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  category: 'skin' | 'laser' | 'dental' | 'body' | 'hair';
  categoryLabel: string;
  description: string;
  duration: string;
  price: number;
  originalPrice?: number;
  popular?: boolean;
  image: string;
  features: string[];
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  branchIds: string[];
  serviceIds: string[];
  image: string;
  bio: string;
  whatsapp: string;
  instagram?: string;
}

export interface Offer {
  id: string;
  title: string;
  badge: string;
  description: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  validUntil: string;
  image: string;
  features: string[];
  serviceId?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  sessionsCount: string;
  doctorName: string;
  procedureType: string;
  resultsDuration: string;
  deviceName: string;
  deviceId: string;
  clientComment: string;
  serviceId: string;
}

export interface ClinicPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  period: string;
  savings: string;
  includes: string[];
  popular?: boolean;
}

export interface Device {
  id: string;
  name: string;
  category: 'technology' | 'device';
  tagline: string;
  description: string;
}

export interface AdvisorRecommendation {
  summary: string;
  serviceIds: string[];
  packageId: string | null;
  doctorIds: string[];
  branchId: string | null;
  devices: { id: string; explanation: string }[];
  isFallback?: boolean;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  branchId: string;
  branchName: string;
  serviceId: string;
  serviceTitle: string;
  doctorId: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'confirmed' | 'pending';
  createdAt: string;
  referenceCode: string;
}

export interface PatientReview {
  id: string;
  patientName: string;
  rating: number;
  date: string;
  serviceName: string;
  doctorName: string;
  comment: string;
  verified: boolean;
}
