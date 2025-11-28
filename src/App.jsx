import './App.css'
import Navbar from './Components/Home/Navbar'

function App() {


  return (
    <>
      <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Your main content here */}
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 p-4">
            <h1 className="text-2xl font-bold text-gray-800">Welcome to CRM Pro</h1>
            <p className="text-gray-600 mt-2">Now We Will start</p>
          </div>
        </div>
      </main>
    </div>
    </>
  )
}

export default App
