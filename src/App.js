import React from 'react';
import { BrowserRouter, Routes, Route } 
  from 'react-router-dom';

const Home = React.lazy(() => 
  import('./pages/Home'));
const Search = React.lazy(() => 
  import('./pages/Search'));
const TailorProfile = React.lazy(() => 
  import('./pages/TailorProfile'));
const Designs = React.lazy(() => 
  import('./pages/Designs'));
const Orders = React.lazy(() => 
  import('./pages/Orders'));
const Profile = React.lazy(() => 
  import('./pages/Profile'));
const Admin = React.lazy(() => 
  import('./pages/Admin'));
const Budget = React.lazy(() => 
  import('./pages/Budget'));

function App() {
  return (
    <BrowserRouter>
      <React.Suspense fallback={
        <div style={{
          backgroundColor:'#FFF8F0',
          minHeight:'100vh',
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          fontSize:'24px'
        }}>
          ✂️ Loading...
        </div>
      }>
        <Routes>
          <Route path="/" 
            element={<Home />} />
          <Route path="/search" 
            element={<Search />} />
          <Route path="/tailor/:id" 
            element={<TailorProfile />} />
          <Route path="/designs" 
            element={<Designs />} />
          <Route path="/orders" 
            element={<Orders />} />
          <Route path="/profile" 
            element={<Profile />} />
          <Route path="/admin" 
            element={<Admin />} />
          <Route path="/budget" 
            element={<Budget />} />
        </Routes>
      </React.Suspense>
    </BrowserRouter>
  );
}

export default App;