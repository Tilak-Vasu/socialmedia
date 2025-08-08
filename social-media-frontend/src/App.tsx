
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import the Main Layout component which contains the TopNav and SideNav
import MainLayout from './components/layout/MainLayout';

// Import all the page components
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import CreatePostPage from './pages/CreatePostPage';
import ProfilePage from './pages/ProfilePage';
import SinglePostPage from './pages/SinglePostPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Routes WITH Main Layout (Includes TopNav and SideNav) --- */}
        {/* The MainLayout component wraps these pages to provide consistent navigation */}
        
        <Route
          path="/"
          element={
            <MainLayout>
              <HomePage />
            </MainLayout>
          }
        />
        <Route
          path="/create"
          element={
            <MainLayout>
              <CreatePostPage />
            </MainLayout>
          }
        />
        <Route
          path="/profile/:username"
          element={
            <MainLayout>
              <ProfilePage />
            </MainLayout>
          }
        />
        <Route
          path="/post/:postId"
          element={
            <MainLayout>
              <SinglePostPage />
            </MainLayout>
          }
        />

        {/* --- Routes WITHOUT Main Layout (Fullscreen Pages) --- */}
        {/* This route is for the combined login/register page and does not have the nav bars */}
        
        <Route path="/login" element={<LoginPage />} />

        {/* --- Catch-all 404 Route --- */}
        {/* This will render if no other route matches */}
        
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;