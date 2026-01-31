import { EduCard, MultiContainer, Typography } from '@ui/index';
import { type FC, useEffect } from 'react';
import { isMastersItem } from '@utils/helpers/eduUtils';
import { useEdu } from '../api/useEdu';
import type { TEduItem } from '../types/Types';
import styles from './Education.module.scss';


export const EducationModule:FC = () => {
  const { eduData, isLoading, error, fetchRequest } = useEdu();

   useEffect(() => {
      fetchRequest();
   }, [fetchRequest]);


  if (isLoading) return <div>Загрузка…</div>;
  if (error)     return <div>Ошибка: {error}</div>;

  const getEduLink = (item: TEduItem) =>
    isMastersItem(item) ? 'masters' : `openEdu/${item.id}`;


  const list = Array.isArray(eduData) ? eduData : [];
 
  return (
    <section>
      <MultiContainer>
        <Typography
          variant='h3'
          weight='bold'
          className={styles.education}
        >
          Образование
        </Typography>

        <div className={styles.cardEdu}>
          {list.map((item) => (
            <EduCard
              key={item.id}
              to={getEduLink(item)} 
              title={item.title}
              description={item.description}
              state={{ 
                crumb: item.title, 
                type: isMastersItem(item) ? 'master' : 'other',
              }} 
            />
          ))}
        </div>
      </MultiContainer>
    </section>
  )
}