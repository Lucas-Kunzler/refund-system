import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";
import { BrowserRouter, Route, Routes } from "react-router";
import LayoutMain from "./pages/layout-main";
import PageHome from "./pages/page-home";
import NewRefundRequest from "./pages/new-refund-request";
import RefundRequest from "./pages/refund-request";
import SuccessfullRequest from "./pages/successfull-request";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <Toaster position="bottom-center" />
        <BrowserRouter>
          <Routes>
            <Route element={<LayoutMain />}>
              <Route index element={<PageHome />} />
              <Route path="/newrequest" element={<NewRefundRequest />} />
              <Route path="/refunds/:id" element={<RefundRequest />} />
              <Route
                path="/successfullrequest"
                element={<SuccessfullRequest />}
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </NuqsAdapter>
    </QueryClientProvider>
  );
}
