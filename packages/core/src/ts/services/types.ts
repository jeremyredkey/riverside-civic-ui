export const CIVIC_SERVICE_ACTIONS = [
  'apply',
  'pay',
  'report',
  'request',
  'register',
  'find',
  'learn',
  'contact',
] as const;

export type CivicServiceAction = (typeof CIVIC_SERVICE_ACTIONS)[number] | (string & {});

export type CivicServiceAudience = 'resident' | 'business' | 'visitor' | 'employee';

export type CivicServiceDelivery = 'online' | 'in-person' | 'phone';

export interface CivicServiceDestination {
  url: string;
  label?: string;
  verified?: boolean;
  demo?: boolean;
}

export interface CivicServiceLocation {
  name?: string;
  address?: string;
  city?: string;
}

export interface CivicServiceProviderMeta {
  system?: string;
  note?: string;
  [key: string]: unknown;
}

export interface CivicService {
  id: string;
  title: string;
  summary: string;
  action: CivicServiceAction;
  department: string;
  provider: string;
  keywords?: string[];
  audiences?: CivicServiceAudience[];
  destination: CivicServiceDestination;
  delivery?: CivicServiceDelivery[];
  languages?: string[];
  eligibility?: string;
  location?: CivicServiceLocation;
  phone?: string;
  related?: string[];
  emergency?: boolean;
  published?: boolean;
  priority?: number;
  providerMeta?: CivicServiceProviderMeta;
}

export interface CivicDepartment {
  id: string;
  name: string;
  summary?: string;
  destination?: string;
  phone?: string;
}

export interface CivicProvider {
  id: string;
  name: string;
  type?: string;
  destination?: string;
  infoUrl?: string;
  phone?: string;
  notes?: string;
}

export interface CivicAction {
  id: string;
  label: string;
}

export interface CivicServicesCatalog {
  schemaVersion?: string;
  package?: string;
  actions?: CivicAction[];
  departments?: CivicDepartment[];
  providers?: CivicProvider[];
  services: CivicService[];
}

export interface CivicServiceFilter {
  department?: string;
  action?: string;
  provider?: string;
}
