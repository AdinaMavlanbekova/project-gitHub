export interface ICustomInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: () => void;
   onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void; 
  placeholder?: string;
  type?: string;
  error?: string;
  label?: string;
  id?: string;
  name?: string
  searchMode?: boolean;
  className?: string;
  visible?: boolean;
  alwaysVisible?: boolean;
  onClear?: () => void;
}
