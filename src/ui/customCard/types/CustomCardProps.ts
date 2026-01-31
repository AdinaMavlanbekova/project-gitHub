export interface CustomCardProps {
  title?: React.ReactNode;
  content?: React.ReactNode;
  actions?: React.ReactNode;
  imageSrc?: string;
  style?: React.CSSProperties;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  buttons?: React.ReactNode[];
  button?: React.ReactNode;
}
