import { type FC, Suspense } from 'react';
import { Header } from '@modules/header';
import { Outlet } from 'react-router-dom';
import { FloatingContact } from '@ui/index';
import { ScrollRestoration } from 'react-router-dom';

export const Layout: FC = () => {

  return (
    <>
      <Header />
      <Suspense fallback={<div>loading...</div>}>
        <main>
          <Outlet />
          <ScrollRestoration />
          <FloatingContact /> 
        </main>
      </Suspense>
      <div>footer</div>
    </>
  );
};
