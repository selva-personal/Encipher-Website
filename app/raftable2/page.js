import "./styles.css";

export default function RafTable2() {
  return (
    <div>
      <div className="margin-b30">
        {" "}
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
              <td>85</td>
              <td>0.3236</td>
            </tr>
            <tr>
              <td>Diabetes Mellitus Type 2 without Complications</td>
              <td>E11.9</td>
              <td>19</td>
              <td>0.104</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div>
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
              <td>85</td>
              <td>0.3236</td>
            </tr>
            <tr>
              <td>Diabetes Mellitus Type 2 without Complications</td>
              <td>E11.9</td>
              <td>19</td>
              <td>0.104</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
