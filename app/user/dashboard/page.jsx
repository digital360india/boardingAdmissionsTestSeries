// "use client";
// import React, { useContext } from "react";
// import UserAnalytics from "@/utils/functions/getUserAnalytics";
// import { UserContext } from "@/providers/userProvider";
// import UserCoursePackagesPage from "@/pages/backend/UserCoursePackagesPage";

// const Page = () => {
//   const { user } = useContext(UserContext);

//   return (
//     <div className="px-4 sm:px-6 lg:px-8 py-6 w-full min-h-screen bg-gray-50">
//       {/* <h1 className="text-xl sm:text-2xl font-bold mb-6 text-gray-800">Home</h1> */}

//       {/* Analytics Section */}
//       {/* {user && (
//         <div className="mb-10 w-full overflow-hidden">
//           <UserAnalytics data={user} />
//         </div>
//       )} */}

//       {/* Packages Section */}
//       {/* <div className="mt-6">
//         <UserCoursePackagesPage />
//       </div> */}
//     </div>
//   );
// };

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid, Video, BookOpen, ClipboardCheck, CircleHelp, Award, Trophy,
  HeartHandshake, IndianRupee, Bell, LogOut, GraduationCap, Presentation,
} from "lucide-react";

// Replace with real data later
const name = "spam";
const reminderCount = 0;
const showSwitch = true;

const outline = "flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent";
const tab = "flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition";

export default function DashboardLayout({ children }) {
  const path = usePathname();

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      home
         </div>
  );
}