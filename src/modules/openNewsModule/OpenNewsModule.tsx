import { useEffect, type FC } from 'react';
import { useParams } from 'react-router-dom';
import { useOpenNewsStore } from './api/useOpenNews';
import { MainImg } from './components/mainImg/MainImg';
import { Info } from './components/info/Info';
import { OtherNews } from './components/otherNews/OtherNews';


export const OpenNewsModule:FC = () => {

  const { id } = useParams();

  const item = useOpenNewsStore((s) => s.item);
  const isLoading = useOpenNewsStore((s) => s.isLoading);
  const error = useOpenNewsStore((s) => s.error);
  const fetchById = useOpenNewsStore((s) => s.fetchById);

  useEffect(() => {
    if (id) void fetchById(id);
  }, [id, fetchById]);
  
  if (isLoading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;
 if (!item)     return <div>Нет данных</div>;
  
  return(
    <>
      <MainImg data={item} />
      <Info data={item} />
      <OtherNews />
    </>
  )
}