export interface IExpertCardType {
  img: string;
  name: string;
  profession: string;
  text: string;
}

export interface IButtonType {
  text: string;
  path: string;
  variant: string;
}

export interface IProps {
  cards: IExpertCardType[];
  buttonData: IButtonType[];
  pageTitle: string;
}
