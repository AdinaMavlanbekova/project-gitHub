// export interface ProjectResult {
//   id: number | string;
//   title: string;
//   text: string;
// }

// export interface ProjectGoal {
//   id: number | string;
//   title: string;
//   text: string;
//   results: ProjectResult[];
// }

// export interface ProjectDetail {
//   id: number | string;
//   title: string;
//   description: string;
//   image: string;     
//   goals: ProjectGoal[];
// }

// export type State = {
//   item: ProjectDetail | null;
//   isLoading: boolean;
//   error: string | null;
//   fetchById: (id: number | string) => Promise<void>;
// };


export interface RawProjectImage {
  id: number;
  image: string;          
  is_main: boolean;
}

export type RawSectionType = 'goals' | 'results' | string;

export interface RawProjectSection {
  id: number;
  section_type: RawSectionType;
  section_type_display: string;
  title: string;
  text: string;
}

export interface RawProject {
  id: number;
  title: string;
  description: string;
  images?: RawProjectImage[];
  sections?: RawProjectSection[];
}

export interface ProjectResult {
  id: number | string;
  title: string;
  text: string;
}

export interface ProjectGoal {
  id: number | string;
  title: string;
  text: string;
  results: ProjectResult[]; 
}

export interface ProjectDetail {
  id: number | string;
  title: string;
  description: string;
  image: string;             
  goals: ProjectGoal[];     
}

export type State = {
  item: ProjectDetail | null;
  isLoading: boolean;
  error: string | null;
  fetchById: (id: number | string) => Promise<void>;
};
