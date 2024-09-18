import RegularButton from "../button";
import "./styles.css";

export default function ApiData({ apiData = [] }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        borderRadius: "10px",
        backgroundColor: "white",
      }}
    >
      <div class="row">
        <div class="col-md-8">
          <div
            style={{
              padding: "10px",
              borderRadius: "20px",
              backgroundColor: "#F0F7FF",
              margin: "5px",
            }}
          >
            <div className="col-12 d-flex align-items-start justify-content-start mt-3 ">
              <span
                className="trust1 font-ks font-16 lineh-16 weight-600 color margin-b10 "
                style={{ borderRadius: "10px" }}
              >
                Summary
              </span>
            </div>

            <div className="margin-b30">
              <table>
                <thead>
                  <tr>
                    <th style={{ borderRadius: "10px 0 0 10px" }}>S.no</th>
                    <th>Category/ICD-10</th>
                    <th style={{ borderRadius: "0 10px 10px 0" }}>
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {apiData.length > 0 &&
                    apiData
                      .sort((a, b) => {
                        if (a.icd_code === "ICD code not available") return 1;
                        if (b.icd_code === "ICD code not available") return -1;
                        return 0;
                      })
                      .map((item, index) => (
                        <tr key={index} style={{ backgroundColor: "white" }}>
                          <td
                            style={{
                              paddingLeft: "40px",
                              borderRadius: "10px 0 0 10px",
                            }}
                          >
                            {index + 1}
                          </td>
                          <td>
                            {item.icd_code === "ICD code not available"
                              ? "Interaction Code"
                              : item.icd_code}
                          </td>
                          <td style={{ borderRadius: "0 10px 10px 0" }}>
                            {item.hcc_desc}
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div
            style={{
              padding: "10px",
              borderRadius: "20px",
              backgroundColor: "#F0F7FF",
              margin: "5px",
            }}
          >
            <div className="col-12 d-flex align-items-start justify-content-start mt-3 ">
              <span
                className="trust1 font-ks font-16 lineh-16 weight-600 color margin-b10 "
                style={{ borderRadius: "10px" }}
              >
                CMS-HCC-V24 & V28
              </span>
            </div>
            <div className="margin-b30">
              <table>
                <thead>
                  <tr>
                    <th style={{ borderRadius: "10px 0 0 10px" }}>
                      HCC-V24
                      {/* -{apiData[0].version || "N/A"} */}
                    </th>
                    <th>HCC-V28</th>
                    <th style={{ borderRadius: "0 10px 10px 0" }}>RAF Score</th>
                  </tr>
                </thead>
                <tbody>
                  {apiData.length > 0 &&
                    apiData.map((item, index) => (
                      <tr key={index} style={{ backgroundColor: "white" }}>
                        <td style={{ borderRadius: "10px 0 0 10px" }}>
                          {item.hcc_code}
                        </td>
                        <td>{item.hcc_code}</td>
                        <td style={{ borderRadius: "0 10px 10px 0" }}>
                          {item.hcc_raf}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
