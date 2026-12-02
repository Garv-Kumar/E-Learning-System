import { Route, Routes } from "react-router";
import SigninPage from './../pages/SigninPage';
import { ToastContainer } from "react-toastify";

function App(){
    return(
        <div>
            <Routes>
                <Route path="/" element={<SigninPage/>}/>
                <Route path="/signup" element={<SigninPage/>}/>
            </Routes>
            <ToastContainer/>
        </div>
    )
}

export default App