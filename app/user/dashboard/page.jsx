"use client";
import React, { useContext } from "react";
import UserAnalytics from "@/utils/functions/getUserAnalytics";
import { UserContext } from "@/providers/userProvider";
import UserCoursePackagesPage from "@/pages/backend/UserCoursePackagesPage";

const Page = () => {
  const { user } = useContext(UserContext);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 w-full min-h-screen bg-gray-50">
      <h1 className="text-xl sm:text-2xl font-bold mb-6 text-gray-800">Home</h1>

      {/* Analytics Section */}
      {/* {user && (
        <div className="mb-10 w-full overflow-hidden">
          <UserAnalytics data={user} />
        </div>
      )} */}

      {/* Packages Section */}
      <div className="mt-6">
        <UserCoursePackagesPage />
      </div>
    </div>
  );
};

export default Page;
