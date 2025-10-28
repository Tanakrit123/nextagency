import { useEffect, useState } from "react";
import "../../css/style.css";
import "../../css/responsive.css";
import { BaseURL, http } from "../utils";
import { Carousel } from "react-bootstrap";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
const Slider = () => {
  const [banner, setBanner] = useState([]);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  console.log(BaseURL);
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);
  useEffect(() => {
    http
      .get("banner")
      .then((response) => {
        setBanner(response.data);
      })
      .catch((error) => {
        console.error("Error fetching banner data:", error);
      });
  }, []);
  const handlePrev = () => {
    setDirection("prev");
    setIndex((prevIndex) =>
      prevIndex === 0 ? carouselItems.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setDirection("next");
    setIndex((prevIndex) =>
      prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
    );
  };
  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
    setDirection(e.direction);
  };
  const carouselItems = banner.map((bannerItem, idx) => {
    const src = BaseURL + "Images/banner/" + bannerItem.namebanner;
    console.log("Debug: src", src);
    console.log("Debug: src", BaseURL);
    return {
      src: src,
      alt: `Slide ${idx + 1}`,
      caption: `Caption ${idx + 1}`,
    };
  });

  return (
    <div className="full_bg ">
      <div className="slider_main">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <Carousel
                activeIndex={index}
                onSelect={handleSelect}
                direction={direction}
              >
                {carouselItems.map((item, idx) => (
                  <Carousel.Item key={idx}>
                    <div className="carousel-caption relative">
                      <div className="row d_flex">
                        <div className="col-md-5">
                          <div className="board" data-aos="fade-right">
                            <i>
                              <img src="images/top_icon.png" alt="#" />
                            </i>
                            <h3>NEXTTIME AGENCY</h3>
                            <div className="link_btn">
                              <a
                                className="read_more"
                                href="Javascript:void(0)"
                              >
                                FOR BIGOLIVE THAILAND <span></span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-7">
                          <div className="banner_img">
                            <figure>
                              <img
                                className="img_responsive"
                                src={item.src}
                                alt={item.alt}
                              />
                            </figure>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel>
              {/* controls */}
              <a
                className="carousel-control-prev"
                onClick={handlePrev}
                role="button"
              >
                <FaArrowLeft />
                <span className="sr-only">Previous</span>
              </a>
              <a
                className="carousel-control-next"
                onClick={handleNext}
                role="button"
              >
                <FaArrowRight />
                <span className="sr-only">Next</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
