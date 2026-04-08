import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Homepage from "../components/Pages/Homepage/Homepage";
import Books from "../components/Pages/books/Books";
import ErrorPage from "../components/Pages/ErrorPage/ErrorPage";
import BookDetails from "../components/Pages/bookDetails/BookDetails";

export const router = createBrowserRouter([
  {
  path: "/",
  element: <MainLayout />,
  children: [
    {
      index: true,
      element: <Homepage/>
    },
      {
        path: "/books",
      element: <Books />,
    },
    {
        path: "/bookDetails/:bookId",
        Component: BookDetails,
        loader: () => fetch("/booksData.json"),
    }
  ],
  errorElement: <ErrorPage/>
  },
]);