import React from "react";

const Notifications = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      
      {/* Page Header */}
      <h1 className="text-3xl font-semibold text-gray-900 mb-2">
        Notifications
      </h1>
      <p className="text-gray-600 mb-10">
        Stay updated with important alerts, leads, and account activity.
      </p>

      {/* Notification List */}
      <div className="space-y-4">
        
        {/* Notification Item */}
        <div className="flex items-start gap-4 border border-gray-200 rounded-xl p-4">
          <div className="h-2 w-2 mt-2 rounded-full bg-blue-600" />
          <div>
            <p className="text-sm text-gray-900 font-medium">
              New lead received
            </p>
            <p className="text-sm text-gray-600">
              A customer has contacted your business. Respond quickly to improve conversion.
            </p>
            <p className="text-xs text-gray-400 mt-1">
              2 minutes ago
            </p>
          </div>
        </div>

        {/* Notification Item */}
        <div className="flex items-start gap-4 border border-gray-200 rounded-xl p-4 bg-gray-50">
          <div className="h-2 w-2 mt-2 rounded-full bg-gray-400" />
          <div>
            <p className="text-sm text-gray-900 font-medium">
              Profile incomplete
            </p>
            <p className="text-sm text-gray-600">
              Complete your business profile to get better visibility in search results.
            </p>
            <p className="text-xs text-gray-400 mt-1">
              1 day ago
            </p>
          </div>
        </div>

        {/* Notification Item */}
        <div className="flex items-start gap-4 border border-gray-200 rounded-xl p-4 bg-gray-50">
          <div className="h-2 w-2 mt-2 rounded-full bg-gray-400" />
          <div>
            <p className="text-sm text-gray-900 font-medium">
              Subscription expiring soon
            </p>
            <p className="text-sm text-gray-600">
              Renew your plan to continue receiving leads without interruption.
            </p>
            <p className="text-xs text-gray-400 mt-1">
              3 days ago
            </p>
          </div>
        </div>

      </div>

      {/* Empty State (optional later) */}
      {/* 
      <div className="mt-12 text-center text-gray-500 text-sm">
        You have no new notifications.
      </div>
      */}
      
    </div>
  );
};

export default Notifications;
