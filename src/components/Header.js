import cute from '../assets/profile-picture.jpg'

function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex items-center justify-between">
      <div className="flex items-center">
        <img
          src={cute}
          alt="Profile"
          className="w-12 h-12 rounded-full mr-4 border-2 border-white object-cover"
        />
        <div>
          <h1 className="text-xl font-bold">Justine britney irish C. Sarado</h1>
          <p className="text-sm">123 Main St, Anytown, USA</p>
          <p className="text-sm">justinesagrado07@gmail.com</p>
        </div>
      </div>
      <nav className="hidden md:block">
        <ul className="flex space-x-6">
          <li className="hover:text-blue-200 cursor-pointer">Home</li>
          <li className="hover:text-blue-200 cursor-pointer">About</li>
          <li className="hover:text-blue-200 cursor-pointer">Contact</li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
