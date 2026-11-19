import { lazy, Suspense } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { Spinner } from '../components/common/Spinner';

const named = (loader, name) => lazy(() => loader().then((m) => ({ default: m[name] })));

const HomePage = named(() => import('../pages/HomePage'), 'HomePage');
const DetectorPage = named(() => import('../pages/DetectorPage'), 'DetectorPage');
const BatchPage = named(() => import('../pages/BatchPage'), 'BatchPage');
const InboxScanPage = named(() => import('../pages/InboxScanPage'), 'InboxScanPage');
const HistoryPage = named(() => import('../pages/HistoryPage'), 'HistoryPage');
const ModelPerformancePage = named(
  () => import('../pages/ModelPerformancePage'),
  'ModelPerformancePage',
);
const DatasetInsightsPage = named(
  () => import('../pages/DatasetInsightsPage'),
  'DatasetInsightsPage',
);
const AboutPage = named(() => import('../pages/AboutPage'), 'AboutPage');
const NotFoundPage = named(() => import('../pages/NotFoundPage'), 'NotFoundPage');

const PageFallback = () => (
  <div className="flex min-h-[40vh] items-center justify-center text-indigo-600 dark:text-indigo-400">
    <Spinner size="lg" label="Loading page…" />
  </div>
);

/** Wraps every page in an error boundary (reset on navigation) and a Suspense fallback. */
const SafePage = () => {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary resetKey={pathname}>
      <Suspense fallback={<PageFallback />}>
        <Outlet />
      </Suspense>
    </ErrorBoundary>
  );
};

export const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route element={<SafePage />}>
        <Route index element={<HomePage />} />
        <Route path="detect" element={<DetectorPage />} />
        <Route path="batch" element={<BatchPage />} />
        <Route path="inbox" element={<InboxScanPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="models" element={<ModelPerformancePage />} />
        <Route path="dataset" element={<DatasetInsightsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Route>
  </Routes>
);
