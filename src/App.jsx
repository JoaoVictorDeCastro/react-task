import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RequireAuth from "./components/RequireAuth";

import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";
import Watched from "./pages/Watched";
import MyReviews from "./pages/MyReviews";
import UserProfile from "./pages/UserProfile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Header />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/filmes/:id" element={<MovieDetail />} />
            <Route path="/pesquisa" element={<Search />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Signup />} />
            <Route path="/usuarios/:id" element={<UserProfile />} />

            <Route
              path="/favoritos"
              element={
                <RequireAuth>
                  <Favorites />
                </RequireAuth>
              }
            />
            <Route
              path="/assistidos"
              element={
                <RequireAuth>
                  <Watched />
                </RequireAuth>
              }
            />
            <Route
              path="/minhas-reviews"
              element={
                <RequireAuth>
                  <MyReviews />
                </RequireAuth>
              }
            />
          </Routes>
        </main>

        <Footer />
      </AuthProvider>
    </BrowserRouter>
  );
}
