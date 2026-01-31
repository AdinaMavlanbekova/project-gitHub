export interface ProjectImage {
  id: number;
  image: string;      
  is_main: boolean;
}

export type SectionType = 'goals' | string;

export interface ProjectSection {
  id: number;
  section_type: SectionType;     
  section_type_display: string;
  title: string;
  text: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  images?: ProjectImage[];        
  sections?: ProjectSection[];     
}

export interface PagedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ProjectCard {
  id: number | string;
  title: string;
  description: string;
  image: string;                  
}

export type TProjectState = {
  all: Project[];                  
  list: Project[];                
  isLoading: boolean;
  error: string | null;

  page: number;
  pageSize: number;
  total: number;                   

  setPage: (p: number) => void;
  fetchPage: (p?: number) => Promise<void>;
};
