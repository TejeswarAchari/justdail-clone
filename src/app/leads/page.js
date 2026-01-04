import React from "react";

const LeadsPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      
      {/* Page Header */}
      <h1 className="text-3xl font-semibold text-gray-900 mb-2">
        Leads
      </h1>
      <p className="text-gray-600 mb-10">
        View, manage, and respond to customer leads generated for your business.
      </p>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* New Leads */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-1">New Leads</h2>
          <p className="text-sm text-gray-600">
            Fresh customer enquiries waiting for your response.
          </p>
        </div>

        {/* Responded Leads */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-1">Responded</h2>
          <p className="text-sm text-gray-600">
            Leads you have already contacted or followed up.
          </p>
        </div>

        {/* Converted Leads */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-1">Converted</h2>
          <p className="text-sm text-gray-600">
            Successful leads that turned into customers.
          </p>
        </div>
      </div>

      {/* Empty State */}
      <div className="mt-12 border border-dashed border-gray-300 rounded-xl p-10 text-center">
        <p className="text-gray-500 text-sm">
          No leads available right now.  
          New leads will appear here when customers contact your business.
        </p>
      </div>

    </div>
  );
};

export default LeadsPage;
