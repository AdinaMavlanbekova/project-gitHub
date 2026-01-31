// export type TEduType = string;


// export interface TEduItem {
//   id: number | string;
//   created_at: string;   
//   updated_at: string; 
//   [key: string]: string | number | undefined;

//   title: string;
//   title_ru: string;
//   title_ky: string;
//   title_en: string;

//   description: string;
//   description_ru: string;
//   description_ky: string;
//   description_en: string;

//   content: string;
//   content_ru: string;
//   content_ky: string;
//   content_en: string;

//   image: string;       
//   type?: TEduType;       
//   date: string;         
// }

// export type TEduState = {
//   eduData: TEduItem[];
//   isLoading: boolean;
//   error: string | null;
//   fetchRequest: () => Promise<void>;
// }

export interface TEduType {
  id: number;
  name: string;
}

export interface TEduItem {
  id: number | string;
  title: string;
  description: string;
  content: string;
  image: string; // url/путь
  type: TEduType;
  date: string; // ISO
}

export interface TEduState {
  eduData: TEduItem[];
  isLoading: boolean;
  error: string | null;
  fetchRequest: () => Promise<void>;
}