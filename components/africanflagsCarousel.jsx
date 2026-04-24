import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const AfricanFlagsCarousel = () => {
 const flags = [
  // North Africa
  { code: "eg", name: "Egypt" },
  { code: "dz", name: "Algeria" },
  { code: "ma", name: "Morocco" },
  { code: "sd", name: "Sudan" },
  
  // West Africa
  { code: "ng", name: "Nigeria" },
  { code: "gh", name: "Ghana" },
  { code: "sn", name: "Senegal" },
  { code: "ci", name: "Ivory Coast" },
  
  // East Africa
  { code: "ke", name: "Kenya" },
  { code: "et", name: "Ethiopia" },
  { code: "tz", name: "Tanzania" },
  { code: "ug", name: "Uganda" },
  { code: "rw", name: "Rwanda" },
  
  // Southern Africa
  { code: "za", name: "South Africa" },
  
  // Central Africa
  { code: "cd", name: "DR Congo" },
  { code: "ss", name: "South Sudan" },
  { code: "cm", name: "Cameroon" }
];
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3
        }
      }
    ]
  };

  return (
    <div className="bg-aqua-600 py-2">
      <Slider {...settings}>
       {flags.map((flag) => (
    <div key={flag.code} className="px-1"> {/* Reduced from px-2 */}
      <div className="flex flex-col items-center">
        <img 
          src={`https://flagcdn.com/w80/${flag.code}.png`}
          className="h-14 w-20 object-cover" // Slightly smaller flags
        />
        <span className="text-xs mt-0.5">{flag.name}</span> {/* Reduced margin */}
      </div>
    </div>
  ))}
      </Slider>
    </div>
  );
};

export default AfricanFlagsCarousel;