import React from "react";

const ProfilePage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      
      {/* Page Header */}
      <h1 className="text-3xl font-semibold text-gray-900 mb-2">
        Profile
      </h1>
      <p className="text-gray-600 mb-10">
        Manage your personal information and account preferences.
      </p>

      {/* Profile Card */}
      <div className="border border-gray-200 rounded-2xl p-6 flex items-center gap-6">
        {/* Avatar */}
        <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl">
          👤
        </div>

        {/* User Info */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Tejeswar Achari
          </h2>
          <p className="text-sm text-gray-600">
            tejeswar@example.com
          </p>
          <p className="text-sm text-gray-600">
            +91 ••••• ••••
          </p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Personal Info */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
          <p className="text-sm text-gray-600 mb-4">
            Update your name, contact details, and profile picture.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:underline">
            Edit Information →
          </button>
        </div>

        {/* Security */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-2">Security</h3>
          <p className="text-sm text-gray-600 mb-4">
            Change your password and manage login activity.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:underline">
            Manage Security →
          </button>
        </div>

        {/* Preferences */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-2">Preferences</h3>
          <p className="text-sm text-gray-600 mb-4">
            Control notifications and language settings.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:underline">
            Update Preferences →
          </button>
        </div>

        {/* Logout */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-2">Sign Out</h3>
          <p className="text-sm text-gray-600 mb-4">
            Log out from your account securely.
          </p>
          <button className="text-sm font-medium text-red-600 hover:underline">
            Sign Out →
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
