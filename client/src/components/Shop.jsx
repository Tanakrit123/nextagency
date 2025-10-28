import "../../css/style.css";
import "../../css/responsive.css";
import { BaseURL, http } from "../utils";
import { useEffect, useState } from "react";
import Aos from "aos";
// ... (your existing imports)

function Shop() {
  const [ban, setBan] = useState([]);

  useEffect(() => {
    Aos.init(Aos.init({ duration: 2000 }));
  }, []);

  const fetchban = async () => {
    try {
      const response = await http.get("banrules");
      setBan(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching banner data:", error);
    }
  };

  useEffect(() => {
    fetchban();
  }, []);

  return (
    <>
      <div className="Shop">
        <div className="container w-50">
          <div className="row">
            <div className="col-md-12 text-center">
              <div className="titlepage text_align_center">
                <br />
                <br />
                <br />
                <br />
                <br />
                <h2>กฏการแบน</h2>
              </div>
            </div>
          </div>
          <div className="col-md-12 text-dark" data-aos="flip-down">
            {ban.length > 0 ? (
              <div>
                {ban.map((rule, index) => (
                  <div key={index}>
                    <img
                      src={`${BaseURL}Images/banrule/${rule.namerule}`}
                      alt={rule.namerule}
                      className="mt-2"
                    />
                    <br />
                  </div>
                ))}
              </div>
            ) : (
              <p className="display-5 text-center">ไม่มีข้อมูล</p>
            )}
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
    </>
  );
}

export default Shop;
