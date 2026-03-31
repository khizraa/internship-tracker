function Login() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold text-purple-600 mb-6">Login</h1>
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-green-500 text-xl mb-4">Welcome back</h2>
        <input
          type="text"
          placeholder="Username"
          className="border p-2 w-full rounded mb-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full rounded mb-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button className="bg-purple-600 text-white w-full py-2 rounded hover:bg-purple-700 transition">
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;