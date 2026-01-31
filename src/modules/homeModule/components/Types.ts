type TCardButton = {
  text: string;
  path: string;
};

type TCardItem = {
  type: 'card';
  title: string;
  content: string;
  buttons?: TCardButton[];
} | {
  type: 'mainImage';
  url: string;
};

export type TCardData = TCardItem[];

//

export interface IHeroButton {
  text: string;
  onClick?: () => void;
}

export interface IHeroConfig {
  image?: string;
  heroTitle?: string;
  heroDescription?: string;
  buttons?: IHeroButton[];
}

export interface IHeroBlockProps {
  heroConfig?: IHeroConfig;
}
