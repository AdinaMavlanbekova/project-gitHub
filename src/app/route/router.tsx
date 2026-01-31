import { createBrowserRouter } from 'react-router-dom';
import { Home } from '@pages/home/view/Home';
import { path } from '@utils/constants/constants';
import { Layout } from '@app/layout/Layout';
import { Education } from '@pages/education';
import { NationalEx } from '@pages/nationalExperts';
import { InternationalEx } from '@pages/internationalExperts';
import { Projects } from '@pages/projects';
import { News } from '@pages/news';
import { OpenProject } from '@pages/openProject';
import { OpenNews } from '@pages/openNews';
import { GlobalSearch } from '@pages/globalSearch/view/GlobalSearch';
import { OpenEdu } from '@pages/openEdu';


export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <Error404 />,
    children: [
      {
        path: path.home,
        element: <Home />,
      },
      {
        path: 'education',
        children: [
          { index: true, element: <Education /> },  
          { path: 'masters', element: <Masters /> }, 
          { path: 'openEdu/:id', element: <OpenEdu /> },    
        ],
      },
      {
        path: path.projects,
        element: <Projects />,
      },
      {
        path: '/project/:id',
        element: <OpenProject />,
      },
      {
        path: path.nationalEx,
        element: <NationalEx />,
      },
      {
        path: path.internationalEx,
        element: <InternationalEx />,
      },
      {
        path: path.news,
        element: <News />,
      },
      {
        path: '/news/:id',
        element: <OpenNews />,
      },
      {
        path: '*',
        element: <Error404 />
      },
      {
        path: path.globalSearch,
        element: <GlobalSearch />
      }
    ],
  },
]);
