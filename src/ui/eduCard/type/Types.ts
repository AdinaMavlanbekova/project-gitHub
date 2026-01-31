export type TEduCardProps = {
  to: string;
  title: string;
  description: string;
  state?: { crumb?: string } & Record<string, unknown>;
};

// export interface TEduItemBase {
//   id: number | string;
//   title: string;
//   description: string;
//   content: string;
//   image: string;              
//   type: { id: number; name: string };
//   date: string;            
// };
