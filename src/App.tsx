import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { usePageMeta } from './hooks/usePageMeta';

const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Highlights = lazy(() => import('./pages/Highlights'));
const Blogs = lazy(() => import('./pages/Blogs'));
const BlogDetails = lazy(() => import('./pages/BlogDetails'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Admin = lazy(() => import('./pages/Admin'));

function RouteFallback() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-24">
      <div className="h-4 w-32 animate-pulse rounded bg-[#E4E4E7]" />
      <div className="mt-4 h-12 w-2/3 animate-pulse rounded bg-[#E4E4E7]" />
      <div className="mt-6 h-5 w-1/2 animate-pulse rounded bg-[#F4F4F5]" />
    </div>
  );
}

function NotFoundPage() {
  usePageMeta({
    title: '404 — Page Not Found | Sham Patil',
    description:
      'The requested route does not exist on Sham Patil’s developer portfolio.',
    noindex: true,
  });

  return (
    <div className="mx-auto max-w-[900px] px-6 py-28 text-center">
      <p className="font-mono text-xs text-[#71717A] tabular-nums">404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[#52525B]">
        The route you visited does not exist on this portfolio.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272A]"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="/highlights" element={<Highlights />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs/:slug" element={<BlogDetails />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}
