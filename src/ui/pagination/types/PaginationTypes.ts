export interface IPaginationProps {
  activePage: number;
  itemsPerPage: number;
  totalItemsCount: number;
  onChange: (page: number) => void;
}