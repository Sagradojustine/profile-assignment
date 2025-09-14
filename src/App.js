import Header from "./components/Header";
import ProfileContent from "./components/ProfileContent";
import SideBar from "./components/Sidebar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        <SideBar />
        <ProfileContent />
      </div>
      <Footer />
    </div>
  );
}

export default App;