import { Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { FragranceFinder } from './components/FragranceFinder';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageRouteSkeleton, ProductDetailSkeleton } from './components/LoadingSkeleton';

const ShopView = lazy(() =>
  import('./components/ShopView').then((m) => ({ default: m.ShopView }))
);
const ProductDetailView = lazy(() =>
  import('./components/ProductDetailView').then((m) => ({ default: m.ProductDetailView }))
);
const WishlistView = lazy(() =>
  import('./components/WishlistView').then((m) => ({ default: m.WishlistView }))
);
const CheckoutView = lazy(() =>
  import('./components/CheckoutView').then((m) => ({ default: m.CheckoutView }))
);
const AccountView = lazy(() =>
  import('./components/AccountView').then((m) => ({ default: m.AccountView }))
);
const AboutView = lazy(() =>
  import('./components/AboutView').then((m) => ({ default: m.AboutView }))
);

function LuruxeShell() {
  const { route, toastMessage, navigate } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F5F2EB] overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        <ErrorBoundary onReset={() => navigate('home')}>
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {route === 'home' && <HomePage />}
              {route !== 'home' && (
                <Suspense
                  fallback={
                    route === 'product' ? <ProductDetailSkeleton /> : <PageRouteSkeleton />
                  }
                >
                  {route === 'shop' && <ShopView />}
                  {route === 'product' && <ProductDetailView />}
                  {route === 'finder' && <FragranceFinder standalone />}
                  {route === 'wishlist' && <WishlistView />}
                  {route === 'checkout' && <CheckoutView />}
                  {route === 'account' && <AccountView />}
                  {route === 'about' && <AboutView />}
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
        </ErrorBoundary>
      </main>

      <Footer />
      <MobileBottomNav />
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 bg-[#141418] border border-[#C9A45C]/60 text-[#F5F2EB] px-4 py-3 text-xs font-medium tracking-wide shadow-2xl"
          >
            <span className="text-[#C9A45C] mr-2">◆</span>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <LuruxeShell />
      </StoreProvider>
    </ErrorBoundary>
  );
}
