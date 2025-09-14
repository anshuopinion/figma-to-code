export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Bishal Baba",
      date: "2023-08-15",
      avatar: "/images/home/avatar-1.jpg",
      rating: 5,
      likes: 12,
      dislikes: 2,
      review: "This course was a game-changer for me. I went from knowing nothing about cars to confidently handling basic repairs. The instructors are top-notch!"
    },
    {
      id: 2,
      name: "Jaya Bachan",
      date: "2023-09-22",
      avatar: "/images/home/avatar-2.jpg",
      rating: 4,
      likes: 8,
      dislikes: 1,
      review: "I enjoyed the detailing course. It was well-structured and the techniques taught were practical and effective. Could use more advanced topics."
    },
    {
      id: 3,
      name: "Priyanshu Baba",
      date: "2023-10-10",
      avatar: "/images/home/avatar-3.jpg",
      rating: 5,
      likes: 15,
      dislikes: 3,
      review: "The painting course exceeded my expectations. The step-by-step guidance and attention to detail were fantastic. I'm now able to create professional-quality paint jobs."
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <div key={index} className="w-5 h-5">
        <img
          src={index < rating ? "/images/home/star.svg" : "/images/home/star-empty.svg"}
          alt="star"
          className="w-5 h-5"
        />
      </div>
    ));
  };

  return (
    <section className="w-full py-3 sm:py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="px-2 sm:px-4 py-3 sm:py-5">
          <h2
            className="text-[#FFFFFF] font-bold text-lg sm:text-xl lg:text-[22px] leading-[1.27] mb-4 sm:mb-6"
            style={{ fontFamily: 'Space Grotesk' }}
          >
            What Our Students Say
          </h2>
          <div className="bg-[#121A21] p-4 sm:p-6 lg:p-8 rounded-lg space-y-4 sm:space-y-6 lg:space-y-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url('${testimonial.avatar}')` }}
                  />
                  <div className="flex flex-col">
                    <span
                      className="text-[#FFFFFF] font-medium text-sm sm:text-base leading-[1.5]"
                      style={{ fontFamily: 'Space Grotesk' }}
                    >
                      {testimonial.name}
                    </span>
                    <span
                      className="text-[#91ADC9] font-normal text-xs sm:text-sm leading-[1.5]"
                      style={{ fontFamily: 'Space Grotesk' }}
                    >
                      {testimonial.date}
                    </span>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {renderStars(testimonial.rating)}
                </div>
                <p
                  className="text-[#FFFFFF] font-normal text-sm sm:text-base leading-[1.5]"
                  style={{ fontFamily: 'Space Grotesk' }}
                >
                  {testimonial.review}
                </p>
                <div className="flex gap-6 sm:gap-9">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 sm:w-5 sm:h-5">
                      <img src="/images/home/thumbs-up.svg" alt="like" className="w-full h-full" />
                    </div>
                    <span
                      className="text-[#91ADC9] font-normal text-sm sm:text-base leading-[1.5]"
                      style={{ fontFamily: 'Space Grotesk' }}
                    >
                      {testimonial.likes}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 sm:w-5 sm:h-5">
                      <img
                        src="/images/home/thumbs-down.svg"
                        alt="dislike"
                        className="w-full h-full transform rotate-180"
                      />
                    </div>
                    <span
                      className="text-[#91ADC9] font-normal text-sm sm:text-base leading-[1.5]"
                      style={{ fontFamily: 'Space Grotesk' }}
                    >
                      {testimonial.dislikes}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}