import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from 'reactstrap';
import Base from './Component/Base';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
 import Login from './Pages/Login';
import Signin from './Pages/Signin';
import Abouts from './Pages/Abouts';
import Services from './Pages/Services';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import UserDashborad from './Pages/User-Raoute/UserDashboard';
import Privateroutes from './Component/Privateroutes';
import ProfileInfo from './Pages/User-Raoute/ProfileInfo';
import AddPost from './Component/Add-Post';
import Home from './Pages/Home';
 import PostPagess from './Pages/PostPagess';
import UserProvider from './context/UserProvider';
import Categories from './Pages/Categories';
import UpdateBlog from './Pages/UpdateBlog';
 
 
  function App() {
  return (

    <UserProvider> 
    <BrowserRouter>

  <ToastContainer position='bottom-center' />

  <Routes>
{/* //Home componenet pass it will retrun the home page /view */}

<Route  path='/' element={<Home/>}  />  
<Route  path='/login' element={<Login/>}  />
<Route  path='/signin' element={<Signin/>}  />
<Route  path='/about' element={<Abouts/>}  />
<Route  path='/service' element={<Services/>}  />
<Route path='/posts/:postId' element={<PostPagess/>} />
  <Route path='/categories/:categoryId' element={<Categories/>} />



{/* private route */}
 <Route  path='/user' element={<Privateroutes/>} >

<Route  path='dashboard' element={<UserDashborad/>}  />
{/* //id ko pass karne ke liye aishe url ka use kiya jata hai */}
<Route  path='profile-info/:userId' element={<ProfileInfo/>}  /> //id ko pass karne ke liye 
<Route  path='add-post' element={<AddPost/>}  />
<Route path="update-blog/:blogId" element={<UpdateBlog />} />

</Route>
  </Routes>
  </BrowserRouter>
   
</UserProvider>
  );
}

export default App;
