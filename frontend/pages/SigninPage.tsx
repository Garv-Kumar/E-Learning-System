import { useNavigate } from "react-router";
import { toast } from "react-toastify";

function SigninPage() {

const navigate = useNavigate()


    const handleSigninClick = ()=>{
      const email = document.getElementById("emailid") as HTMLInputElement
      const password = document.getElementById("passwordid") as HTMLInputElement
        if(email.value==""|| password.value==""){
            toast.error("enter all the feilds")
        }
        else{
            try {
                toast.success('Sigin Successfull')
                navigate('/home')
            } catch (error) {
                toast.error("err")
            }
    }
    }
  return (
    <div className="min-h-screen bg-white">

      <header className="border-b p-4 border-gray-400 text-blue-700 font-bold">
        E-Learning-Portal
      </header>

      <main className="flex justify-center items-center min-h-[90vh]">
        <div className="w-80">

          <h1 className="text-2xl font-bold text-black">
            Welcome back
          </h1>

          <p className="text-gray-500 mb-6">
            Log in to continue learning.
          </p>

          <label className="block mb-2 text-black">Email</label>
          <input id="emailid"
            type="email"
            placeholder="you@example.com"
            className="input input-bordered w-full mb-4"
            // required
          />

          <label className="block mb-2 text-black">Password</label>
          <input id="passwordid"
            type="password"
            className="input input-bordered w-full"
            // onChange={e=>console.log(e.target.value)}
            // required
          />

          <p className="text-right my-4 text-black">
            <a href="/forgot-password">Forgot password?</a>
          </p>

          <button type="button" className="btn btn-primary w-full" onClick={handleSigninClick}>
            Log in
          </button>

          <p className="text-center mt-6 text-black">
            New here? <a href="/signup">Create an account</a>
          </p>

        </div>
      </main>
    </div>
  );
}

export default SigninPage;
