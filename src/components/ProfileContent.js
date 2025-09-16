function ProfileContent() {
  return (
    <main className="flex-1 p-6 bg-gray-50">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Personal Information</h2>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Basic Details</h3>
            <p className="mb-1"><span className="font-medium">Name:</span>Justine Britney Irish C. Sagrado</p>
            <p className="mb-1"><span className="font-medium">Age:</span> 23</p>
            <p className="mb-1"><span className="font-medium">Occupation:</span> Student Assistant</p>
            <p className="mb-1"><span className="font-medium">Location:</span> Iligan City</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Education</h3>
            <p className="mb-1"><span className="font-medium">Degree:</span> BS Information Technology</p>
            <p className="mb-1"><span className="font-medium">College:</span> St. Peter's College</p>
          </div>
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">About Me</h3>
          <p className="text-gray-600">
            
          </p>
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Skills</h3>
          <div className="flex flex-wrap gap-2">
         
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProfileContent;
