export interface KeyDirectionImage {
  image: string;
}

export interface KeyDirectionText {
  title: string;
  content: string;
}

export interface KeyDirectionData extends KeyDirectionImage, KeyDirectionText {}

export type TCardData = {
  title: string;
  content: string;
  modalContent: KeyDirectionData;
  buttons: string[];
};

export interface IProps {
  data: {
    title: string;
    content: string;
    modalContent: KeyDirectionData;
  }[];
  variant?: 'grey' | 'blue';
}


export type KeyDirectionDTO = {
  id: number | string;
  title: string;
  full_description: string;
  image: string;      
  image_url?: string;
};

export type KeyDirectionsData = {
  title: string;
  content: string;
  modalContent: {
    title: string;
    text: string;
    img?: string;
  };
};

export type KeyDirectionsState = {
  list: KeyDirectionData[];
  isLoading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  fetchById: (id: number | string) => Promise<void>;
};
