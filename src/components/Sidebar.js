function SideBar() {
  return (
    <aside className="w-64 bg-gray-800 text-white p-6 h-screen fixed md:relative">
      <div className="p-5 border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Navigation</h2>
        <button id="close-sidebar" className="md:hidden text-gray-400 hover:text-white">
          <i className="fas fa-times"></i>
        </button>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150">
              <i className="fas fa-home w-5 mr-3 text-center"></i>
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150">
              <i className="fas fa-user w-5 mr-3 text-center"></i>
              <span>Profile</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150">
              <i className="fas fa-briefcase w-5 mr-3 text-center"></i>
              <span>Projects</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150">
              <i className="fas fa-chart-line w-5 mr-3 text-center"></i>
              <span>Analytics</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150">
              <i className="fas fa-cog w-5 mr-3 text-center"></i>
              <span>Settings</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition duration-150">
              <i className="fas fa-question-circle w-5 mr-3 text-center"></i>
              <span>Help</span>
            </a>
          </li>
        </ul>
        
        <div className="mt-10 pt-6 border-t border-gray-700">
          <div className="flex items-center p-3">
          </div>
        </div>
      </nav>
    </aside>
  );
}

export default SideBar;