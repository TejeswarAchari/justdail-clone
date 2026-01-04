import React from "react";

const InvestorsRelationsPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      
      {/* Page Title */}
      <h1 className="text-3xl font-semibold text-gray-900 mb-2">
        Investor Relations
      </h1>
      <p className="text-gray-600 mb-10">
        Transparent communication and timely disclosures for our investors.
      </p>

      {/* Key Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Company Overview */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Company Overview</h2>
          <p className="text-sm text-gray-600">
            Learn about our business model, growth strategy, and long-term vision.
          </p>
        </div>

        {/* Financials */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Financial Information</h2>
          <p className="text-sm text-gray-600">
            Access quarterly results, annual reports, and financial statements.
          </p>
        </div>

        {/* Governance */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Corporate Governance</h2>
          <p className="text-sm text-gray-600">
            Details about board composition, policies, and ethical practices.
          </p>
        </div>

        {/* Investor Contact */}
        <div className="border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-2">Investor Contact</h2>
          <p className="text-sm text-gray-600">
            For investor-related queries, please reach out to our IR team.
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-xs text-gray-500 mt-12">
        © {new Date().getFullYear()} Your Company Name. All rights reserved.
      </p>
    </div>
  );
};

export default InvestorsRelationsPage;
