import React from "react";

export default function Account() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Account Settings</h3>
      </div>

      <div className="flex items-start gap-4 pb-4 border-b border-dashed">
        <div>
          <img
            src="https://i.pravatar.cc/100?img=47"
            alt="avatar"
            className="w-16 h-16 rounded-full object-cover"
          />
        </div>

        <div className="flex-1">
          <div className="font-semibold">Marry Doe</div>
          <div className="text-xs text-gray-500">Marry@Gmail.Com</div>

          <p className="text-gray-600 mt-4 text-sm">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam.
          </p>
        </div>
      </div>

      {/* body can have more settings */}
      <div className="flex-1 mt-6 text-sm text-gray-600">
        {/* placeholder for additional account settings */}
      </div>
    </div>
  );
}
