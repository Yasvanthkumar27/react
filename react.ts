import { useState } from "react";

export default function App() {
  const [pincode, setPincode] = useState("");
  const [postOffices, setPostOffices] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    setError("");
    setPostOffices([]);
    setFilter("");

    if (pincode.length !== 6) {
      setError("Pincode must be 6 digits");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        https://api.postalpincode.in/pincode/${pincode}
      );
      const data = await res.json();

      if (data[0].Status === "Error") {
        setError("Couldn't find the postal data you're looking for...");
        return;
      }

      setPostOffices(data[0].PostOffice);
    } catch {
      setError("Something went wrong while fetching data");
    } finally {
      setLoading(false);
    }
  };

  const filteredData = postOffices.filter((po) =>
    po.Name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      <style>{`
        body {
          font-family: Arial, sans-serif;
        }
        .container {
          display: flex;
          gap: 40px;
          padding: 40px;
        }
        .left {
          width: 30%;
        }
        .right {
          width: 70%;
        }
        input {
          width: 100%;
          padding: 8px;
          margin: 8px 0;
        }
        button {
          padding: 8px 16px;
          cursor: pointer;
        }
        .error {
          color: red;
          margin-top: 10px;
        }
        .loader {
          margin-top: 10px;
          font-weight: bold;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 20px;
        }
        .card {
          border: 1px solid #ccc;
          padding: 12px;
          border-radius: 4px;
        }
      `}</style>

      <div className="container">
        <div className="left">
          <h2>Enter Pincode</h2>
          <input
            type="text"
            placeholder="Pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />
          <button onClick={handleLookup}>Lookup</button>

          {loading && <p className="loader">Loading...</p>}
          {error && <p className="error">{error}</p>}
        </div>

        <div className="right">
          {postOffices.length > 0 && (
            <>
              <h3>Pincode: {pincode}</h3>
              <input
                type="text"
                placeholder="Filter by post office name"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />

              <div className="grid">
                {filteredData.length > 0 ? (
                  filteredData.map((po, index) => (
                    <div className="card" key={index}>
                      <p><b>Name:</b> {po.Name}</p>
                      <p><b>Branch Type:</b> {po.BranchType}</p>
                      <p><b>Delivery Status:</b> {po.DeliveryStatus}</p>
                      <p><b>District:</b> {po.District}</p>
                      <p><b>State:</b> {po.State}</p>
                    </div>
                  ))
                ) : (
                  <p className="error">
                    Couldn't find the postal data you're looking for...
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}