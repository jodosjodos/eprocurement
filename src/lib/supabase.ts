import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '/utils/supabase/info';

const supabaseUrl = `https://${projectId}.supabase.co`;

export const supabase = createClient(supabaseUrl, publicAnonKey);

// User roles enum
export enum UserRole {
  REQUESTOR = 'requestor',
  BUDGET_HOLDER = 'budget_holder',
  PROCUREMENT_OFFICER = 'procurement_officer',
  EVALUATION_COMMITTEE = 'evaluation_committee',
  FINANCE_OFFICER = 'finance_officer',
  COUNTRY_DIRECTOR = 'country_director',
  VENDOR = 'vendor',
  INTERNAL_AUDITOR = 'internal_auditor',
  SYSTEM_ADMIN = 'system_admin'
}

// Procurement method types
export enum ProcurementMethod {
  DIRECT = 'direct',
  RFQ = 'rfq',
  OPEN_TENDER = 'open_tender',
  SINGLE_SOURCE = 'single_source',
  EMERGENCY = 'emergency',
  FRAMEWORK = 'framework'
}

// PR status types
export enum PRStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  RETURNED = 'returned',
  CONVERTED = 'converted'
}

// Tender status types
export enum TenderStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  CLOSED = 'closed',
  UNDER_EVALUATION = 'under_evaluation',
  AWARDED = 'awarded',
  CANCELLED = 'cancelled'
}

// Vendor status types
export enum VendorStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  SUSPENDED = 'suspended',
  BLACKLISTED = 'blacklisted'
}

// Types
export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  department?: string;
  phone?: string;
  created_at: string;
}

export interface Vendor {
  id: string;
  vendor_name: string;
  registration_number: string;
  email: string;
  phone: string;
  business_category: string;
  status: VendorStatus;
  tax_clearance_expiry?: string;
  created_at: string;
}

export interface PurchaseRequisition {
  id: string;
  pr_number: string;
  requestor_id: string;
  requestor_name: string;
  title: string;
  description: string;
  estimated_value_usd: number;
  cost_centre: string;
  required_delivery_date: string;
  status: PRStatus;
  procurement_method?: ProcurementMethod;
  created_at: string;
  updated_at: string;
}

export interface Tender {
  id: string;
  tender_number: string;
  pr_id?: string;
  title: string;
  method: ProcurementMethod;
  publication_date?: string;
  clarification_deadline?: string;
  submission_deadline: string;
  opening_date?: string;
  status: TenderStatus;
  estimated_value_usd: number;
  created_at: string;
}

export interface Bid {
  id: string;
  tender_id: string;
  vendor_id: string;
  vendor_name: string;
  bid_amount_usd: number;
  submission_time: string;
  status: string;
}
