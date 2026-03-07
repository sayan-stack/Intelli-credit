import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/login";
import CompanyProfilePage from "./pages/company-profile";
import DataInputPage from "./pages/data-input";
import AnalysisResultsPage from "./pages/analysis-results";
import DashboardLayout from "./layouts/dashboard-layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    Component: DashboardLayout,
    children: [
      {
        path: "profile",
        Component: CompanyProfilePage,
      },
      {
        path: "submit",
        Component: DataInputPage,
      },
      {
        path: "results",
        Component: AnalysisResultsPage,
      },
    ],
  },
]);