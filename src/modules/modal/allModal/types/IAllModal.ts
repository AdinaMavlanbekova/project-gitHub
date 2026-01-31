// src/modules/modal/types/IAllModal.ts
export interface IAllModalProps {
  type: 'sub' | 'don' | 'cardOpen';
  isOpen: boolean;
  onClose: () => void;
  data?: {
    title: string;
    content: string;
    image?: string;
  };
}
