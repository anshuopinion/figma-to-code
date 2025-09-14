export default function CoursesSection() {
  const courses = [
    {
      id: 1,
      title: "Engine Repair Fundamentals",
      description: "Learn the basics of engine repair and maintenance.",
      image: "/images/home/course-1.jpg"
    },
    {
      id: 2,
      title: "Professional Car Detailing",
      description: "Master the art of car detailing and restoration.",
      image: "/images/home/course-2.jpg"
    },
    {
      id: 3,
      title: "Custom Car Painting",
      description: "Create stunning custom paint jobs for any vehicle.",
      image: "/images/home/course-3.jpg"
    }
  ];

  return (
    <section className="w-full py-3 sm:py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="px-2 sm:px-4 py-3 sm:py-5">
          <h2
            className="text-[#FFFFFF] font-bold text-lg sm:text-xl lg:text-[22px] leading-[1.27] mb-4 sm:mb-6"
            style={{ fontFamily: 'Space Grotesk' }}
          >
            Popular Courses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {courses.map((course) => (
              <div key={course.id} className="flex flex-col bg-[#1a252f] rounded-lg overflow-hidden hover:bg-[#1f2a36] transition-colors">
                <div
                  className="h-[140px] sm:h-[169px] bg-cover bg-center"
                  style={{ backgroundImage: `url('${course.image}')` }}
                />
                <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
                  <h3
                    className="text-[#FFFFFF] font-medium text-sm sm:text-base leading-[1.5]"
                    style={{ fontFamily: 'Space Grotesk' }}
                  >
                    {course.title}
                  </h3>
                  <p
                    className="text-[#91ADC9] font-normal text-xs sm:text-sm leading-[1.5]"
                    style={{ fontFamily: 'Space Grotesk' }}
                  >
                    {course.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}