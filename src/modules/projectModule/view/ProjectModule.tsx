import { useState,useEffect, type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomInput, Pagination, Typography, CustomCard, CustomButton } from '@ui/index';
import { useProject } from '../api/useProject';
import styles from './ProjectModule.module.scss';


export const ProjectModule: FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { 
    list, 
    total, 
    page, 
    pageSize, 
    isLoading, 
    error,
    setPage, 
    fetchPage, 
  } = useProject();

  useEffect(() => { void fetchPage(page); }, [page, fetchPage]);
  
  const onPageChange = (next: number) => setPage(next);

  const filtered = list.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) return <div>Загрузка…</div>;
  if (error)     return <div>Ошибка: {error}</div>;

  return (
    <div className={styles.main}>
      <Typography
        variant='h3'
        weight='bold'
        className={styles.heading}
      >
        Проекты
      </Typography>

      <div className={styles.inputWrapper}>
        <div className={styles.inputContainer}>
          <CustomInput
            placeholder='Поиск по имени'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            searchMode
            alwaysVisible
          />
        </div>
      </div>

      <div className={styles.cardsWrapper}>
        {filtered.map((p) => {
          const main = p.images?.find(i => i?.is_main) ?? p.images?.[0];
          const imageSrc = main?.image ?? '';

          return (
            <CustomCard
              key={p.id}
              imageSrc={imageSrc}
              // imageSrc={p.image}
              title={p.title}
              content={p.description}
              button={ 
                <CustomButton
                  className='greyButton'
                  onClick={() => navigate(`/project/${p.id}`)}
                >
                  <Typography
                    variant='body1'
                    weight='regular'
                    color='black'
                  >
                    Подробнее
                  </Typography>
                </CustomButton>
              }
            />
          )
        })}
      </div>

      {total > pageSize && (
        <Pagination
          totalItemsCount={total}
          activePage={page}
          itemsPerPage={pageSize}
          onChange={onPageChange}  
        />
      )}
    </div>
  );
};
