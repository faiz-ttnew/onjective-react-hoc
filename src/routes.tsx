import Header from './layout/header';
import Fragment from './pages/fragment';
import HighOrder from './pages/hoc';


const routes = [
   {
      path: '/',
      element: <Header />,
      children: [
         {
            path: '/',
            element: <Fragment />,
         },
         {
            path: '/hoc',
            element: <HighOrder />,
         },
      ]
   }
];

export default routes;