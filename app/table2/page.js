import Layout from "@/components/layout/Layout";
import Link from "next/link";
import "./styles.css";

export default function Tables2() {
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Condition</th>
            <th>ICD-10 Code</th>
            <th>RAF Score</th>
            <th>HCC Weight</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Chronic systolic (congestive) heart failure</td>
            <td>I50.22</td>
            <td>226</td>
            <td>0.569</td>
          </tr>
          <tr>
            <td>
              Type 2 diabetes mellitus with diabetic chronic kidney disease
            </td>
            <td>E11.22</td>
            <td>37</td>
            <td>0.295</td>
          </tr>
          <tr>
            <td>
              Unspecified atherosclerosis of native arteries of extremities,
              bilateral legs
            </td>
            <td>I70.203</td>
            <td>108</td>
            <td>0.263</td>
          </tr>
          <tr>
            <td>Benign carcinoid tumour of the kidney</td>
            <td>D3A.093</td>
            <td>22</td>
            <td>0.337</td>
          </tr>
          <tr>
            <td>
              Central retinal vein occlusion, right eye, with macular edema
            </td>
            <td>H34.8110</td>
            <td>298</td>
            <td>0.312</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
