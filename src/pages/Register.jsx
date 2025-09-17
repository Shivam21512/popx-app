export default function Register() {
  return (
    <form className="pt-8">
      <h2 className="text-2xl font-bold mb-2 text-gray-900">Create your PopX account</h2>
      <div className="mb-3">
        <label className="block text-xs font-semibold text-purple-700 mb-1">Full Name<span className="text-red-500">*</span></label>
        <input className="w-full border rounded px-3 py-2 text-sm outline-purple-500" placeholder="Marry Doe" />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-semibold text-purple-700 mb-1">Phone number<span className="text-red-500">*</span></label>
        <input className="w-full border rounded px-3 py-2 text-sm outline-purple-500" placeholder="Marry Doe" />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-semibold text-purple-700 mb-1">Email address<span className="text-red-500">*</span></label>
        <input className="w-full border rounded px-3 py-2 text-sm outline-purple-500" placeholder="Marry Doe" />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-semibold text-purple-700 mb-1">Password<span className="text-red-500">*</span></label>
        <input className="w-full border rounded px-3 py-2 text-sm outline-purple-500" type="password" placeholder="Marry Doe" />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-semibold text-purple-700 mb-1">Company name</label>
        <input className="w-full border rounded px-3 py-2 text-sm outline-purple-500" placeholder="Marry Doe" />
      </div>
      <div className="mb-3">
        <label className="block text-xs font-semibold text-purple-700 mb-2">Are you an Agency?<span className="text-red-500">*</span></label>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-1">
            <input type="radio" className="accent-purple-600" name="agency" value="yes" defaultChecked />
            Yes
          </label>
          <label className="flex items-center gap-1">
            <input type="radio" className="accent-purple-600" name="agency" value="no" />
            No
          </label>
        </div>
      </div>
      <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-semibold mt-4">
        Create Account
      </button>
    </form>
  );
}
