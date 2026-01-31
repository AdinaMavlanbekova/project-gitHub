export interface Partner {
  id: number | string;
  name: string;
  logo: string;    
  website?: string;  
  href: string
}

export type PartnersState = {
  partnerData: Partner[];          
  isLoading: boolean;
  error: string | null;
  fetchRequest: () => Promise<void>;
};