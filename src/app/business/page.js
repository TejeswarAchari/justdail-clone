import React from "react";

const BusinessPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      
      {/* Page Header */}
      <h1 className="text-3xl font-semibold text-gray-900 mb-2">
        My Business
      </h1>
      <p className="text-gray-600 mb-10">
        Manage your business profile, visibility, and customer interactions.
      </p>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Business Profile</h2>
          <p className="text-sm text-gray-600 mb-4">
            Update your business name, address, contact details, and category.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:underline">
            Edit Profile →
          </button>
        </div>

        {/* Leads */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Leads & Enquiries</h2>
          <p className="text-sm text-gray-600 mb-4">
            View and respond to customer enquiries in real time.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:underline">
            View Leads →
          </button>
        </div>

        {/* Visibility */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Visibility & Ranking</h2>
          <p className="text-sm text-gray-600 mb-4">
            Improve your ranking by completing profile and adding photos.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:underline">
            Improve Visibility →
          </button>
        </div>

        {/* Billing */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Billing & Plans</h2>
          <p className="text-sm text-gray-600 mb-4">
            Manage subscriptions, invoices, and payment history.
          </p>
          <button className="text-sm font-medium text-blue-600 hover:underline">
            Manage Billing →
          </button>
        </div>
      </div>

      {/* Empty State / Hint */}
      <div className="mt-12 bg-gray-50 border border-gray-200 rounded-xl p-6">
        <p className="text-sm text-gray-600">
          Tip: Complete your business profile to get more visibility and leads.
        </p>
      </div>

    </div>
  );
};

export default BusinessPage;
