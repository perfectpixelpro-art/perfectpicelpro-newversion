export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          ✨ Tailwind is Working!
        </h1>
        
        <p className="text-gray-600 mb-6">
          If you can see this styled card with a gradient background, your Tailwind CSS setup is perfect!
        </p>

        <div className="space-y-3">
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition duration-200">
            Primary Button
          </button>
          
          <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition duration-200">
            Success Button
          </button>
          
          <button className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-200">
            Danger Button
          </button>
        </div>

        <div className="mt-6 p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 rounded">
          <p className="font-semibold">✓ Your setup is complete!</p>
          <p className="text-sm mt-1">Start building amazing things with React + Tailwind + Vite</p>
        </div>
      </div>
    </div>
  )
}