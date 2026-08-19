import { Navigate, Route, Routes } from 'react-router-dom'
import CreateBook from './book/CreateBook'
import ReadAllBook from './book/ReadAllBook'
import UpdateBook from './book/UpdateBook'
import CreateBorrow from './borrow/CreateBorrow'
import ReadAllBorrow from './borrow/ReadAllBorrow'
import Dashboard from './Dashboard'
import Login from './user/Login'
import ReadProfile from './user/profile/ReadProfile'
import UpdateProfile from './user/profile/UpdateProfile'
import Signup from './user/Signup'

const LMSNavRoute = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Navigate to="/user/login" replace /> } />
            <Route path="/user/login" element = {<Login />} > </Route>
            <Route path="/user/sign-up" element = {<Signup />} > </Route>
            <Route path='/dashboard' element={<Dashboard /> } />
            <Route path='/book' element={<ReadAllBook />} />
            <Route path='/book/create' element={<CreateBook />} />
            <Route path='/book/update/:id' element={<UpdateBook />} />
            <Route path='/borrow' element={<ReadAllBorrow />} /> 
            <Route path='/borrow/create' element={<CreateBorrow />} /> 
            <Route path="/user/profile" element={<ReadProfile />} />
            <Route path="/user/profile/update/:id" element={<UpdateProfile />} />
        </Routes>
    </div>
  )
}

export default LMSNavRoute