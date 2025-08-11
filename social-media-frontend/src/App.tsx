import  { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logOut } from './store/slices/authSlice';
import LikedPostsPage from './pages/LikedPostsPage'; // Import the new page

// Import Layout Component
import MainLayout  from './components/layout/MainLayout';
import EditProfilePage from './pages/EditProfilePage'; // <-- Import the new page

// Import Page Components
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import CreatePostPage from './pages/CreatePostPage';
import ProfilePage from './pages/ProfilePage';
import SinglePostPage from './pages/SinglePostPage';
import NotFoundPage from './pages/NotFoundPage';
import PublicProfilePage from './pages/PublicProfilePage';

/**
 * A helper component that doesn't render anything.
 * Its only job is to live inside the Router context so it can use hooks,
 * and to listen for the global 'logout' event dispatched by the apiClient.
 */
const LogoutListener = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // This function will be called when the 'logout' event is dispatched
    const handleLogout = () => {
      console.log("Logout event received from apiClient. Clearing session.");
      // Clear the user's state from Redux
      dispatch(logOut());
      // Redirect the user to the login page
      navigate('/login');
    };

    // Set up the event listener
    window.addEventListener('logout', handleLogout);

    // Clean up the event listener when the component is unmounted
    return () => {
      window.removeEventListener('logout', handleLogout);
    };
  }, [dispatch, navigate]); // Dependencies for the effect

  return null; // This component has no UI
};

function App() {
  return (
    <BrowserRouter>
      {/*
        The LogoutListener must be placed inside BrowserRouter
        so it has access to routing context (via the useNavigate hook).
      */}
      <LogoutListener />
      
      <Routes>
        {/* --- Routes WITH Main Layout --- */}
        <Route
          path="/"
          element={<MainLayout><HomePage /></MainLayout>}
        />
        <Route
          path="/create"
          element={<MainLayout><CreatePostPage /></MainLayout>}
        />
        <Route
          path="/profile/:username"
          element={<MainLayout><ProfilePage /></MainLayout>}
        />
        <Route
          path="/liked"
          element={
            <MainLayout>
              <LikedPostsPage />
            </MainLayout>
          }
        />
        <Route 
          path="/user/:username" 
          element={<MainLayout><PublicProfilePage /></MainLayout>}
        />
        <Route
          path="/profile/edit"
          element={
            <MainLayout>
              <EditProfilePage />
            </MainLayout>
          }/>
        <Route
          path="/post/:postId"
          element={<MainLayout><SinglePostPage /></MainLayout>}
        />

        {/* --- Route WITHOUT Main Layout --- */}
        <Route path="/login" element={<LoginPage />} />

        {/* --- Catch-all 404 Route --- */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;