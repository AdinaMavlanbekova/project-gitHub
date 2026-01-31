import { type FC, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MultiContainer, Typography } from '@ui/index'
import { IconProjectFlag, IconProjectBurger } from '@assets/icons/index';
import { useOpenProject } from '../api/useOpenProject';
import style from './OpenProject.module.scss'


export const OpenProjectModule:FC = () => {

  const { id } = useParams<{ id: string }>();
  const { item, isLoading, error, fetchById } = useOpenProject();

  useEffect(() => {
    if (id) void fetchById(id);
  }, [id, fetchById]);

  if (!id) return <div className={style.container}>Некорректный ID</div>;
  if (isLoading) return <div className={style.container}>Загрузка…</div>;
  if (error) return <div className={style.container}>Ошибка: {error}</div>;
  if (!item) return <div className={style.container}>Проект не найден</div>;

  return (
    <section className={style.container}>
      <Typography
        variant='h3'
        weight='bold'
        className={style.zagolovok1}
      >
        {item.title}
      </Typography>

      <div className={style.korrupImg}>
        {item.image && (
          <div className={style.korrupImg1}>
            <img
              src={item.image}
              alt={item.title}
            />
          </div>
        )}

        {item.image && (
          <div className={style.korrupImg2}>
            <div className={style.korrupImg3}>
              <img
                src={item.image}
                alt={item.title}
              />
            </div>
          </div>  
        )}
      </div>

      <MultiContainer className={style.mainBlock}>

        <Typography
          className={style.zagolovok2}
          variant='h3'
          weight='semiBold'
        >
          О проекте
        </Typography>

        <Typography
          className={style.description}
          variant='body1'
          weight='regular'
        >
          {item.description}
        </Typography>

        <div className={style.projectBlock}>
          <div className={style.block}>
            <span className={style.projectIcon}><IconProjectFlag /></span>
            <Typography
              className={style.zagolovok2}
              variant='h5'
              weight='bold'
              color='oxfordBlue'
            >
              Цели проекта
            </Typography>

            {item.goals?.length ? (
              <ul className={style.projectInfo}>
                {item.goals.map(g => (
                  <li key={g.id}>
                    <strong>{g.title}</strong>
                    {g.text && <div>{g.text}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <Typography
                variant='body1'
                weight='regular'
                color='yaleBlue'
              >
                Цели не указаны.
              </Typography>
            )}
          </div> 
        </div>

        <div className={style.projectBlock}>
          <div className={style.block}>
            <span className={style.projectIcon1}><IconProjectBurger /></span>
            <Typography
              className={style.zagolovok2}
              variant='h5'
              weight='bold'
              color='oxfordBlue'
            >
              Результаты
            </Typography>

            {item.goals?.some(g => g.results?.length) ? (
              <ul className={style.projectInfo}>
                {item.goals.flatMap(g => g.results || []).map(r => (
                  <li key={r.id}>
                    <strong>{r.title}</strong>
                    {r.text && <div>{r.text}</div>}
                  </li>
                ))}
              </ul>
            ) : (
              <Typography
                variant='body1'
                weight='regular'
                color='yaleBlue'
              >
                Результаты не указаны.
              </Typography>
            )}
          </div>
        </div>
      </MultiContainer>
    </section>
  );
};
