import { Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import SigninPage from './../pages/SigninPage';
import SignupPage from './../pages/SignupPage';
import AddCoursePage from './../pages/AddCoursePage';
import HomePage from './../pages/HomePage';
function App(){
    return(
        <div>
            <Routes>
                <Route path="/" element={<SigninPage/>}/>
                <Route path="/signup" element={<SignupPage/>}/>
                <Route path="/teacher/add-course" element={<AddCoursePage/>}/>
                <Route path ="/home" element={<HomePage/>}/>
            </Routes>
            <ToastContainer/>
        </div>
    )
}

export default App