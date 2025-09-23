"use client";
import React, { useEffect, useState } from "react";
import { db } from "@/firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import CourseCarousel from "@/components/backend/CourseCarousel";

const UserCoursePackagesPage = () => {
  const [coursePackages, setCoursePackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCoursePackages = async () => {
    try {
      const snapshot = await getDocs(collection(db, "coursePackages"));
      const packagesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCoursePackages(packagesData);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching course packages:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoursePackages();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-lg">Loading course packages...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen  py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl ">
     

        {/* Course packages list */}
        {/* <CoursePackagesLists coursePackages={coursePackages} /> */}
        <CourseCarousel/>
      </div>
    </div>
  );
};

export default UserCoursePackagesPage;
