"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const cardData = [
  {
    id: 1,
    imageSrc:
      "https://firebasestorage.googleapis.com/v0/b/boardingadmissions-f3ba3.appspot.com/o/boardingadmission%2FaceEntrence.jpg?alt=media&token=36422149-e55f-4ccc-bb9e-673b8a984449",
    title: "ACE ENTRANCE EXAM",
    route: "https://www.boardingadmissions.com/coursepackages/Aceentranceexam",
    description:
      "Unlock Your Boarding School Dream and Ace the Entrance Exam with Confidence",
    features: [
      "Online Classes",
      "Personal Interview Preparation",
      "Mock Tests",
      "Doubt-Clearing Sessions",
    ],
  },
  {
    id: 2,
    imageSrc:
      "https://firebasestorage.googleapis.com/v0/b/boardingadmissions-f3ba3.appspot.com/o/images%2Ffoundation.jpeg?alt=media&token=e5a844b7-e07b-494f-ba42-a4c7f8f1ffcf",
    title: "FOUNDATION COURSES",
    route: "https://www.boardingadmissions.com/coursepackages/Foundationcourses",
    description: "Build a Strong Academic Base to thrive in every subject",
    features: [
      "4th Grade - 6th Grade",
      "6th Grade - 8th Grade",
      "8th Grade",
      "9th Grade",
    ],
  },
  {
    id: 3,
    imageSrc:
      "https://firebasestorage.googleapis.com/v0/b/boardingadmissions-f3ba3.appspot.com/o/boardingadmission%2FSoft%20Skills.jpg?alt=media&token=6ee4b211-951b-4fbe-8471-73894560236a",
    title: "SOFT SKILL MASTERY",
    route: "https://www.boardingadmissions.com/coursepackages/Softskillmastery",
    description: "Pathway to Personal Excellence or Skills Mastery",
    features: [
      "Communication Skills",
      "Emotional Intelligence",
      "Problem-Solving",
      "Leadership",
    ],
  },
  {
    id: 4,
    imageSrc:
      "https://firebasestorage.googleapis.com/v0/b/boardingadmissions-f3ba3.appspot.com/o/images%2Fboardingcompatibilitytest.png?alt=media&token=b3f71995-989c-4edd-89c8-886b5167dd18",
    title: "BOARDING COMPATIBILITY TEST",
    route: "https://www.boardingadmissions.com/coursepackages/Boardingcompatibilitytest",
    description:
      "Find Your Ideal Boarding School Fit with Our Boarding Compatibility Test",
    features: ["Compatibility Test", "Psychiatric Evaluation"],
  },
  {
    id: 5,
    imageSrc: "/card5.svg",
    title: "CUSTOMIZED COURSES",
    route: "https://www.boardingadmissions.com/coursepackages/Customizedcourses",
    description:
      "Tailor-made learning experiences designed to fit your individual needs and goals.",
    features: [
      "One-on-One Classes",
      "Learning Material",
      "Flexible Schedule",
      "Regular Feedback",
    ],
  },
];

export default function CourseGrid() {
  const router = useRouter();

  return (
    <div className="w-full  lg:pt-14 pt-8 lg:pb-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid of Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardData.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-transform duration-200 hover:scale-105 flex flex-col"
            >
              {/* Image */}
              <Image
                src={card.imageSrc}
                width={400}
                height={220}
                alt={card.title}
                className="w-full h-40 object-cover rounded-t-lg"
              />

              {/* Content */}
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-primary02 text-lg font-semibold text-center">
                  {card.title}
                </h2>
                <p className="text-sm text-gray-600 text-center mt-2 mb-3">
                  {card.description}
                </p>

                {/* Features */}
                <ul className="text-sm text-primary02 font-light flex flex-col gap-2 mb-4 flex-grow">
                  {card.features.map((feature, index) => (
                    <li key={index} className="border-b pb-2 text-center">
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <div className="flex justify-center mt-auto">
                  <button
                    onClick={() => router.push(card.route)}
                    className="px-4 py-2 bg-gradient01 text-white rounded-md shadow-md hover:opacity-90 transition"
                  >
                    View Course
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
