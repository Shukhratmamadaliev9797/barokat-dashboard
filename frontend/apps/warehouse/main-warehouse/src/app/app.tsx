import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from '@frontend-nx2/ui';
import { InventoryPage } from './pages/books';
import { InventoryAddBookPage } from './pages/books/create';
import { InventoryAddVariantPage } from './pages/books/add-variant';
import { InventoryDetailPage } from './pages/books/details';
import { InventoryEditPage } from './pages/books/edit';
import { ProductsPage } from './pages/products';
import { ProductsAddPage } from './pages/products/create';
import { ProductsEditPage } from './pages/products/edit';
import { ProductDetailPage } from './pages/products/details';
import { AuthorsPage } from './pages/authors';
import { PublishersPage } from './pages/publishers';
import { CategoriesPage } from './pages/categories';
import { CollectionsPage } from './pages/collections';
import { CollectionsCreatePage } from './pages/collections/create';
import { CollectionsEditPage } from './pages/collections/edit';
import { CollectionsDetailPage } from './pages/collections/details';
import { ProductAktSverkaPage } from './pages/product-akt-sverka';
import { ProductAktSverkaDetailPage } from './pages/product-akt-sverka/details';
import { ProductTurnoverPage } from './pages/product-turnover';

export function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Navigate to="inventory" replace />} />

        <Route path="inventory" element={<InventoryPage />} />
        <Route
          path="inventory/add-book"
          element={<InventoryAddBookPage />}
        />
        <Route
          path="inventory/:id/add-variant"
          element={<InventoryAddVariantPage />}
        />
        <Route path="inventory/:id/edit" element={<InventoryEditPage />} />
        <Route path="inventory/:id" element={<InventoryDetailPage />} />

        <Route path="products" element={<ProductsPage />} />
        <Route path="products/create" element={<ProductsAddPage />} />
        <Route path="products/:id/edit" element={<ProductsEditPage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="collections" element={<CollectionsPage />} />
        <Route path="collections/create" element={<CollectionsCreatePage />} />
        <Route path="collections/:id/edit" element={<CollectionsEditPage />} />
        <Route path="collections/:id" element={<CollectionsDetailPage />} />
        <Route path="authors" element={<AuthorsPage />} />
        <Route path="publishers" element={<PublishersPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="product-akt-sverka" element={<ProductAktSverkaPage />} />
        <Route path="product-turnover" element={<ProductTurnoverPage />} />
        <Route
          path="product-akt-sverka/:id"
          element={<ProductAktSverkaDetailPage />}
        />

        <Route path="inventar" element={<InventoryPage />} />
        <Route path="inventar/kitob-qoshish" element={<InventoryAddBookPage />} />
        <Route
          path="inventar/:id/variant-qoshish"
          element={<InventoryAddVariantPage />}
        />
        <Route path="inventar/:id/edit" element={<InventoryEditPage />} />
        <Route path="inventar/:id" element={<InventoryDetailPage />} />
        <Route path="tovarlar" element={<ProductsPage />} />
        <Route path="tovarlar/qoshish" element={<ProductsAddPage />} />
        <Route path="tovarlar/:id/edit" element={<ProductsEditPage />} />
        <Route path="tovarlar/:id" element={<ProductDetailPage />} />
        <Route path="mualliflar" element={<AuthorsPage />} />
        <Route path="nashriyotlar" element={<PublishersPage />} />
        <Route path="bolimlar" element={<CategoriesPage />} />
      </Routes>
    </>
  );
}

export default App;
