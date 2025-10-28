import { useState, useEffect } from "react";
import Slider from "react-slick"; // Import Slider from the appropriate library
import Modal from "react-bootstrap/Modal"; // Make sure to import Modal from React-Bootstrap
import LinesEllipsis from "react-lines-ellipsis";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BaseURL, http } from "../utils";
import "../../css/style.css";

function Card() {
  const [cardNewsList, setCardNewsList] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    const fetchNewsList = async () => {
      try {
        const response = await http.get("news");
        setCardNewsList(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching news data:", error);
      }
    };

    fetchNewsList();
  }, []);

  const handleShow = (news) => {
    setSelectedNews(news);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedNews(null);
  };
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <>
      {cardNewsList.length > 0 && (
        <div className="container-fluid m-3">
          {cardNewsList.length > 5 ? (
            <Slider {...settings} className="custom-slider">
              {cardNewsList.map((news) => (
                <div key={news.id} className="card my-5">
                  <img
                    src={`${BaseURL}Images/news/${news.picture}`}
                    className="card-img-top"
                    alt={`Image-${news.id}`}
                    style={{
                      height: "18rem",
                      width: "28rem",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                  <div
                    className="card-body"
                    style={{
                      height: "8rem",
                    }}
                  >
                    <h5 className="card-title">{news.header}</h5>
                    <p className="card-text">
                      <LinesEllipsis
                        text={news.story}
                        maxLine="3"
                        ellipsis="..."
                        trimRight
                        basedOn="letters"
                      />
                    </p>
                  </div>
                  <div className="card-footer text-center">
                    <button
                      type="button"
                      className="btn"
                      style={{
                        backgroundColor: "orangeRed",
                        color: "white",
                      }}
                      onClick={() => handleShow(news)}
                    >
                      Show
                    </button>
                  </div>
                </div>
              ))}
            </Slider>
          ) : (
            <div className="row">
              <div className="col d-flex flex-wrap">
                {cardNewsList.map((news) => (
                  <div
                    className="card mb-3"
                    style={{ width: "18rem" }}
                    key={news.id}
                  >
                    <img
                      src={`${BaseURL}Images/news/${news.picture}`}
                      alt={`Image-${news.id}`}
                      className="card-img-top"
                      style={{
                        height: "18rem",
                        width: "30rem",
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                    <div
                      className="card-body "
                      style={{
                        height: "8rem",
                      }}
                    >
                      <h5 className="card-title">{news.header}</h5>
                      <p className="card-text">
                        <LinesEllipsis
                          text={news.story}
                          maxLine="1"
                          ellipsis="..."
                          trimRight
                          basedOn="letters"
                        />
                      </p>
                      <div className="card-footer text-center">
                        <button
                          type="button"
                          className="btn"
                          style={{
                            backgroundColor: "orangeRed",
                            color: "white",
                          }}
                          onClick={() => handleShow(news)}
                        >
                          Show
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {show && (
            <Modal show={show} onHide={handleClose} className="text-center">
              <Modal.Body>
                <h1 className="m-4">{selectedNews?.header}</h1>
                <img
                  src={`${BaseURL}Images/news/${selectedNews?.picture}`}
                  alt={`Image-${selectedNews?.id}`}
                  style={{ width: "18rem", height: "auto", cursor: "pointer" }}
                  className="m-4"
                />
                <p
                  className="m-4"
                  style={{
                    whiteSpace: "normal",
                    wordWrap: "break-word",
                    maxWidth: "500px",
                  }}
                >
                  {selectedNews?.story}
                </p>
              </Modal.Body>
              <Modal.Footer>
                <button className="btn btn-secondary" onClick={handleClose}>
                  ปิด
                </button>
              </Modal.Footer>
            </Modal>
          )}
        </div>
      )}
    </>
  );
}

export default Card;
