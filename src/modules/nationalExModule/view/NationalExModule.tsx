import { type FC, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Pagination } from '@ui/index';
import { ExpertsUi } from '@ui/experts/view/ExpertsUi';
import { path } from '@utils/constants/constants';
import { useNatEx } from '../api/useNatEx';


export const NationalExModule: FC = () => {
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
    } = useNatEx();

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
    <section>
      <ExpertsUi
        key={`intl-${page}`}
        cards={cards}
        buttonData = {[
          {text: t('nav.nationalEx'), path: path.nationalEx, variant: 'expertButtonActive'},
          {text: t('nav.internationalEx'), path: path.internationalEx, variant: 'expertButtonDis'},
        ]}
        pageTitle={t('nav.nationalEx')}
      />
      {total > pageSize && (
        <Pagination
          totalItemsCount={total}
          activePage={page}
          itemsPerPage={pageSize}
          onChange={onPageChange}  
        />
      )}
    </section>
  );
};
