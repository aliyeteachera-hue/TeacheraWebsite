import { createBrowserRouter } from 'react-router';
import RootLayout from './components/RootLayout';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import ContactPage from './components/ContactPage';
import WhoWeAre from './components/WhoWeAre';
import CoursesHub from './components/CoursesHub';
import ComingSoon from './components/ComingSoon';
import PricingPage from './components/PricingPage';
import AcademyPage from './components/AcademyPage';
import ArticleDetailPage from './components/ArticleDetailPage';
import CorporatePage from './components/CorporatePage';
import MethodologyPage from './components/MethodologyPage';
import ProgramDetailPage from './components/ProgramDetailPage';
import SpeakUpPage from './components/SpeakUpPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: LandingPage },
      { path: 'giris', Component: AuthPage },
      { path: 'iletisim', Component: ContactPage },
      { path: 'biz-kimiz', Component: WhoWeAre },
      { path: 'fiyatlar', Component: PricingPage },
      { path: 'academy', Component: AcademyPage },
      { path: 'academy/:slug', Component: ArticleDetailPage },
      { path: 'kurumsal', Component: CorporatePage },
      { path: 'metodoloji', Component: MethodologyPage },
      { path: 'speakup', Component: SpeakUpPage },
      {
        path: 'egitimlerimiz',
        children: [
          { index: true, Component: CoursesHub },

          // Dynamic program detail route — catches all :lang/:program combos
          { path: ':lang/:program', Component: ProgramDetailPage },
        ],
      },
      {
        path: '*',
        Component: LandingPage,
      },
    ],
  },
]);