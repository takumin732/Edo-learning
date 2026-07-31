import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import SearchList from "./pages/SearchList";
import PersonProfile from "./pages/PersonProfile";
import QuoteDetail from "./pages/QuoteDetail";
import WorryList from "./pages/WorryList";
import WorryResult from "./pages/WorryResult";
import MyPage from "./pages/MyPage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchList />} />
        <Route path="/people/:personId" element={<PersonProfile />} />
        <Route path="/quotes/:quoteId" element={<QuoteDetail />} />
        <Route path="/worry" element={<WorryList />} />
        <Route path="/worry/:worryId" element={<WorryResult />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
