import { Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import SigninPage from './../pages/SigninPage';
import SignupPage from './../pages/SignupPage';
function App(){
    return(
        <div>
            <Routes>
                <Route path="/" element={<SigninPage/>}/>
                <Route path="/signup" element={<SignupPage/>}/>
            </Routes>
            <ToastContainer/>
        </div>
    )
}

export default App