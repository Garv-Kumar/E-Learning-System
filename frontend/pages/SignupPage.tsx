
import { useNavigate } from 'react-router';

function SignupPage() {
     const navigate = useNavigate()


     return(
     <div className="min-h-screen bg-white">

      <header className="border-b p-4 border-gray-400 text-blue-700 font-bold">
        E-Learning-Portal
      </header>

      <main className="flex justify-center items-center grid-cols-2 min-h-[95vh]">
        <form className="w-80">

          <h1 className="text-2xl font-bold text-black">
            Create your account
          </h1>

          <p className="text-gray-500 mb-3">
            It only takes a minute.
          </p>
          <div className='grid grid-cols-2 gap-4'>
          <div>
          <label className="block mb-1 text-black">First name</label>
          <input
            type="text"
            className="input input-bordered w-full"
            required
          />
          </div>
          <div>
          <label className="block mb-1 text-black">Last name</label>
          <input
            type="text"
            className="input input-bordered w-full"
            required
          />
          </div>
          <div>
          <label className="block mb-1 text-black">Email</label>
          <input
            type="email"
            className="input input-bordered w-full"
            required
          />
          </div>
          <div>
           <label className="block mb-1 text-black">Phone</label>
          <input
            type="tel"
            maxLength={10}
            className="input input-bordered w-full"
            required
          />
          </div>
          <div>
            <label className="block mb-1 text-black">Gender</label>
            <select className='select select-bordered w-full'
            required
            defaultValue="">
                <option value="" disabled>Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
          </div>
          <div>
            <label className="block mb-1 text-black">Date of birth</label>
          <input
            type="date"
            className="input input-bordered w-full"
            required
          />
          </div>
          <div>
            <label className="block mb-1 text-black">I am a</label>
            <select className='select select-bordered w-full'
            required
            defaultValue="">
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                </select>
          </div>
          <div>
           <label className="block mb-1 text-black">Pincode</label>
          <input
            type="text"
            maxLength={6}
            className="input input-bordered w-full"
            required
          />
          </div>
          <div>
          <label className="block mb-1 text-black">State</label>
          <input
            type="text"
            className="input input-bordered w-full"
            required
          />
          </div>
          <div>
          <label className="block mb-1 text-black">City</label>
          <input
            type="text"
            className="input input-bordered w-full"
            required
          />
          </div>
          </div>
          <div>
          <label className="block mb-1 text-black">Password</label>
          <input id="passwordid"
            type="password"
            className="input input-bordered w-full"
            required
          />
          </div>
          <button className="btn btn-primary mt-1 w-full">
            Register
          </button>

          <p className="text-center mt-2 text-black">
            Already have an account? <a href="/">Log in</a>
          </p>

        </form>
      </main>
    </div>
    );
}

export default SignupPage;