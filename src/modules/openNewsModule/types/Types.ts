export type TMainImg = {
  image: string,
  date: string | number,
  title: string
}
export type TMainImgProps = {
  data: TMainImg;
};

export type TInfo = {
  description: string,
  image: string,
}
export type TInfoProps = {
  data: TInfo;
}

export type TNewsItem = {
  id: number | string;
  title: string;
  description: string;
  image: string;
  date: string | number;  
  category: string;
};

export type OpenNewsState = {
  item: TNewsItem | null;   
  isLoading: boolean;
  error: string | null;

  fetchById: (id: string | number) => Promise<void>;
};