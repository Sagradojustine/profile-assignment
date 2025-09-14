function ProfileContent() {
  return (
    <main className="flex-1 p-6 bg-gray-50">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Personal Information</h2>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Basic Details</h3>
            <p className="mb-1"><span className="font-medium">Name:</span>Justine britney irish C. Sarado</p>
            <p className="mb-1"><span className="font-medium">Age:</span> 28</p>
            <p className="mb-1"><span className="font-medium">Occupation:</span> Software Developer</p>
            <p className="mb-1"><span className="font-medium">Location:</span> San Francisco, CA</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Education</h3>
            <p className="mb-1"><span className="font-medium">Degree:</span> B.S. Computer Science</p>
            <p className="mb-1"><span className="font-medium">University:</span> Tech University</p>
            <p className="mb-1"><span className="font-medium">Graduation:</span> 2018</p>
          </div>
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">About Me</h3>
          <p className="text-gray-600">
            I'm a passionate software developer with 5+ years of experience in building web applications. 
            I enjoy solving complex problems and learning new technologies. In my free time, I like hiking, 
            reading, and contributing to open-source projects.
          </p>
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Skills</h3>
          <div className="flex flex-wrap gap-2">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">JavaScript</span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">React</span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Node.js</span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">HTML/CSS</span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Python</span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">SQL</span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProfileContent;