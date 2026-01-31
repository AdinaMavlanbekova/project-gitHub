import { type FC, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ExpertsUi, Pagination } from '@ui/index';
import { path } from '@utils/constants/constants';
import { useInterEx } from '../api/useInterEx';

export const InternationalExModule: FC = () => {
  const { t } = useTranslation();
  const {
    list, 
    total, 
    page, 
    pageSize, 
    isLoading, 
    error,
    setPage, 
    fetchOnce,
  } = useInterEx();

  useEffect(() => { void fetchOnce(); }, [fetchOnce]);

  const onPageChange = (next: number) => setPage(next);


  const cards = list.map(e => ({
    id: e.id,  
    img: e.image,
    name: e.name,
    profession: e.is_international ? 'International expert' : 'National expert',
    text: e.bio_full,
  }));

  if (isLoading) return <div>Загрузка…</div>;
  if (error)     return <div>Ошибка: {error}</div>;

  return (
    <>
      <ExpertsUi
        key={`intl-${page}`}
        cards={cards}
        buttonData={[
          { text: t('nav.nationalEx'),      path: path.nationalEx,      variant: 'expertButtonDis' },
          { text: t('nav.internationalEx'), path: path.internationalEx, variant: 'expertButtonActive' },
        ]}
        pageTitle={t('nav.internationalEx')}
      />
      {total > pageSize && (
        <Pagination
          totalItemsCount={total}
          activePage={page}
          itemsPerPage={pageSize}
          onChange={onPageChange}  
        />
      )}
    </>
  );
};
