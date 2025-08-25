import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const ReviewsCarousel = () => {
  const reviews = [
    { id: 1, text: "Amazing service, always on time!", name: "John D." },
    { id: 2, text: "Very reliable logistics partner.", name: "Sarah K." },
    { id: 3, text: "Best experience, highly recommend.", name: "Ali R." },
    { id: 4, text: "They handled my shipment perfectly.", name: "Emma W." },
    { id: 5, text: "Professional and fast service.", name: "David M." },
    { id: 6, text: "Goods always delivered safely.", name: "Sophia L." },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } }
    ]
  };

  return (
    <section className="reviews">
      <h2>What Our Clients Say</h2>
      <Slider {...settings}>
        {reviews.map((r) => (
          <div key={r.id} className="review-card">
            <p>"{r.text}"</p>
            <h4>- {r.name}</h4>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default ReviewsCarousel;
