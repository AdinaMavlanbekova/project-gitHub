import type { FC } from 'react';
import { Modal } from '@ui/index';
import { SubmitForm } from '@modules/modal/components/submitForm/index';
import { CardOpenModal } from '../../components/cardOpenModal/view/CardOpenModal';
import type { IAllModalProps } from '../types/IAllModal';

export const AllModal: FC<IAllModalProps> = ({ type, isOpen, onClose, data }) => {

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
    >
      {type === 'sub' && <SubmitForm />}
      {type === 'cardOpen' && data && (
        <CardOpenModal
          image={data.image ?? ''}
          title={data.title}
          text={data.content}
        />
      )}
    </Modal>
  );
};
