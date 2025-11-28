import './App.css'
import Banner from './Components/Home/Banner'
import Company from './Components/Home/Company'
import Content from './Components/Home/Content'
import Footer from './Components/Home/Footer'
import Navbar from './Components/Home/Navbar'

function App() {


  return (
    <>
      <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Your main content here */}
        <Banner></Banner>
        <Content></Content>
        <Company></Company>
        <Footer></Footer>
      </main>
    </div>
    </>
  )
}

export default App
