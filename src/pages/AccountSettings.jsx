export default function AccountSettings() {
  return (
    <div className="py-8">
      <h2 className="text-lg font-semibold mb-4">Account Settings</h2>
      <div className="flex items-start gap-4 mb-4">
        <div className="relative">
          <img className="w-14 h-14 rounded-full object-cover" src="https://randomuser.me/api/portraits/women/68.jpg" alt="Profile"/>
          <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.586-6.586A2 2 0 1015.172 7z" />
            </svg>
          </span>
        </div>
        <div>
          <div className="font-bold">Marry Doe</div>
          <div className="text-gray-400 text-sm">Marry@Gmail.Com</div>
        </div>
      </div>
      <div className="text-gray-400 mb-4">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>
    </div>
  );
}
