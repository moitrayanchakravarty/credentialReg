import Button from '../components/Button'

export default function Dashboard() {
  const handleLogout = () => {
    console.log('logout clicked')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Welcome to the VERIFIER Dashboard
        </h1>
        <div className="mt-8">
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      </div>
    </div>
  )
}
