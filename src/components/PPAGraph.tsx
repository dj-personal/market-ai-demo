import React, { useEffect, useState } from "react";
import Plot, { PlotParams } from "react-plotly.js";

interface PPAGraphProps {
  brand: string;
  segment: string;
  flavor: string;
}

// Define the expected shape of API response
interface PlotlyResponse {
  data: PlotParams["data"];
  layout: PlotParams["layout"];
}

const PPAGraph: React.FC<PPAGraphProps> = ({ brand, segment, flavor }) => {
  const [plotData, setPlotData] = useState<PlotlyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const brandList = ["PARLE-G", "TIGER", "SUNFEAST"]
    async function fetchGraphData() {
      try {
        const response = await fetch("http://localhost:8000/price-graph", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            brand: brandList,   // ✅ brandList is array: ["Parle-G", "Tiger", "Sunfeast"]
            segment: segment,
            flavor: flavor,
          }),
        });

        if (!response.ok) throw new Error("Failed to fetch graph data");


        const data: PlotlyResponse = await response.json();
        console.log("--plot data", data)
        setPlotData(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load graph data. Please try again.");
      }
    }

    fetchGraphData();
  }, [brand, segment, flavor]);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!plotData) return null;

  return (
    <div className="mt-6 w-full max-w-5xl mx-auto">

      {/* ✅ Insights Section */}
      <div className="mb-6 p-5 bg-blue-50 border border-blue-200 rounded-xl">
        <h2 className="text-lg font-semibold text-blue-900 mb-2">Insights: Price Efficiency Across Pack Sizes</h2>

        <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
          <li>
            Parle-G maintains premium perception in small packs but loses ground on large-pack value.
          </li>

          <li>
            Tiger uses aggressive bulk pricing (up to{" "}
            <span className="font-semibold">79% cheaper per kg</span>) to win volume-heavy households.
          </li>

          <li>
            Sunfeast positions itself in the middle—balancing brand and value without extreme pricing.
          </li>
        </ul>
      </div>

      {/* ✅ Plotly Chart */}
      <div className="h-[600px] items-center">
        <Plot
          data={plotData.data}
          layout={plotData.layout}
          style={{ width: "100%", height: "100%" }}
          config={{ responsive: true }}
        />
      </div>
    </div>
  );
};

export default PPAGraph;





// import React, { useEffect, useState } from "react";
// import Plot, { PlotParams } from "react-plotly.js";

// interface PPAGraphProps {
//   brand: string;
//   segment: string;
//   flavor: string;
// }

// // Define the expected shape of API response
// interface PlotlyResponse {
//   data: PlotParams["data"];
//   layout: PlotParams["layout"];
// }

// const PPAGraph: React.FC<PPAGraphProps> = ({ brand, segment, flavor }) => {
//   const [plotData, setPlotData] = useState<PlotlyResponse | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     async function fetchGraphData() {
//       try {
//         const response = await fetch(
//           `http://localhost:8000/price-graph?brand=${encodeURIComponent(brand)}&segment=${encodeURIComponent(segment)}&flavor=${encodeURIComponent(flavor)}`
//         );
//         if (!response.ok) throw new Error("Failed to fetch graph data");

//         const data: PlotlyResponse = await response.json();
//         setPlotData(data);
//       } catch (err) {
//         console.error(err);
//         setError("Unable to load graph data. Please try again.");
//       }
//     }

//     fetchGraphData();
//   }, [brand, segment, flavor]);

//   if (error) return <p style={{ color: "red" }}>{error}</p>;
//   if (!plotData) return null;

//   return (
//     <div className="mt-6 w-3xl max-w-3xl mx-auto h-[600px]">
//       <Plot
//         data={plotData.data}
//         layout={plotData.layout}
//         style={{ width: "100%", height: "100%" }}
//         config={{ responsive: true }}
//       />
//     </div>
//   );
// };

// export default PPAGraph
