function AddCoursePage() {
    return (
       <div className="min-h-screen bg-base-200 flex flex-col justify-center items-center p-6 gap-2">
            <h1 className="text-3xl font-bold text-base-content">Add Course page</h1>
            <p className="text-sm text-base-content/60 mb-4">Create a new course and make it available to students.</p>
            <div className="card bg-base-100 shadow-xl border border-base-300 p-6 w-full max-w-3xl">
                <form className="grid grid-cols-2 gap-x-6 gap-y-8">
                    <div>
                        <label htmlFor="courseCode" className="block mb-2">Course Code</label>
                    <input
                        id="courseCode"
                        type="text"
                        placeholder="Enter Course code"
                        className="input input-bordered w-full"
                    />
                    </div>
                    
                    <div>
                        <label htmlFor="courseName" className="block mb-2">
                        Course Name
                    </label>

                    <input
                        id="courseName"
                        type="text"
                        placeholder="Enter course name"
                        className="input input-bordered w-full"
                    />
                    </div>

                    <div>
<label htmlFor="amount" className="block mb-2">
                        Course Amount (₹)
                    </label>

                    <input
                        id="amount"
                        type="number"
                        placeholder="Enter course amount"
                        className="input input-bordered w-full"
                    />
                    </div>

                    <div>
                        <label htmlFor="description" className="block mb-2">
                        Course Description
                    </label>

                    <textarea
                        id="description"
                        placeholder="Describe your course..."
                        className="textarea textarea-bordered w-full h-8"
                        rows={4}
                    />
                    </div>
                    <button type="submit" className="btn btn-primary w-full col-span-2">
                        Add Course
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddCoursePage;