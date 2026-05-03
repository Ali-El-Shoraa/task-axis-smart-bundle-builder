import { createBrowserRouter } from "react-router-dom";
import BuilderTable from "../pages/builder/BuilderTable";
import CategoryPage from "../pages/category/CategoryPage";
import ProductPage from "../pages/product/ProductPage";
import MainLayout from "../components/layout/MainLayout";
import { ErrorState } from "../components/shared/ErrorState";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorState />,
    children: [
      {
        index: true,
        element: <BuilderTable />,
      },
      {
        path: "category/:name",
        element: <CategoryPage />,
      },
      {
        path: "product/:id",
        element: <ProductPage />,
      },
    ],
  },
]);
