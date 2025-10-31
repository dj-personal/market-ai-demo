
import React from "react";
import { Card } from "primereact/card";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import cemResults from "../constants/cem_results";
import { TrendingUp, TrendingDown } from "lucide-react";



interface CEMSummaryProps {
  data: PredictedShareChangeResult;
}


export default function CEMSummary({ data }: CEMSummaryProps) {
  if (!data || data.length < 2) return null;

  const result = cemResults[0];

  const isIncrease = result.cem > 0;
  const icon = isIncrease ? (
    <TrendingUp className="w-5 h-5 text-green-600" />
  ) : (
    <TrendingDown className="w-5 h-5 text-red-600" />
  );

  // own_elasticity * (1 + CEM)
  const oldElasticity = data[1].elasticity_based_prediction.own_elasticity;            // Example: 0.08
  const updatedElasticity = oldElasticity * (1 + result.cem); // Example: 0.08 * 1.105 = 0.0884

  // const isIncrease = updatedElasticity > oldElasticity;

  const summaryText = `The elasticity will ${isIncrease ? "increase" : "decrease"
    } by ${(Math.abs(result.cem * 100)).toFixed(2)}% (from ${(oldElasticity).toFixed(2)
    }% to ${(updatedElasticity).toFixed(2)}%) due to external macroeconomic factors.`;

  return (
    <div className="w-full max-w-5xl mx-auto mt-0">

      {/* ✅ Unified Card */}
      <Card className="shadow-md border border-blue-200 rounded-2xl bg-blue-50 p-0">

        <h2 className="text-xl font-semibold text-blue-900 mb-2">
          Macro-Economic Adjustment Factors (CEM Summary)
        </h2>
        {/* ✅ Summary Header */}
        {/* <div className="flex items-center gap-3 mb-4">
          {icon}
          <h2 className="text-lg font-semibold text-blue-900">{summaryText}</h2>
        </div> */}

        {/* ✅ CEM Score */}
        <div className="">
          <h5 className="text-md font-semibold text-blue-900 ">
            Consumer Elasticity Modifier (CEM): {result.cem.toFixed(3)}
          </h5>

          {/* <p className="text-blue-900 italic leading-relaxed text-base pb-3">
            {summaryText}
          </p> */}
          <div className="flex items-center gap-3 mb-4">
            {icon}
            <p className="text-blue-900 italic leading-relaxed text-base pb-3">{summaryText}</p>
          </div>
        </div>

        {/* ✅ Description */}
        <p className="text-blue-800 text-base leading-relaxed mb-6">
          Macro-economic indicators influence how sensitive consumers are to
          price movements based on external triggers. A higher CEM value implies stronger
          external pressure—like commodity inflation, supply volatility, and
          broader consumer sentiment—impacting demand elasticity.
        </p>



        {/* ✅ Table Header */}
        <h3 className="text-lg font-semibold text-blue-900 mb-3">
          Top Macro-Economic Contributors to CEM
        </h3>

        {/* ✅ Styled DataTable */}
        <DataTable
          value={result.top_indicators}
          stripedRows
          responsiveLayout="scroll"
          className="rounded-xl overflow-hidden shadow bg-white text-base"
          tableClassName="text-base"
          headerClassName="text-base"
          rowClassName={() => "text-base"}
        >
          <Column
            field="indicator"
            header="Parameter"
            headerClassName="bg-blue-100 text-blue-900 font-semibold text-base"
            bodyClassName="font-medium text-blue-900p-1"
          />
          <Column
            field="difference"
            header="Percentage Change"
            headerClassName="bg-blue-100 text-blue-900 font-semibold text-base"
            // body={(rowData) => Number(rowData.difference).toFixed(3)}
            bodyClassName="text-center text-blue-800p-1"
          />
          <Column
            field="value"
            header="Indicator Value"
            headerClassName="bg-blue-100 text-blue-900 font-semibold text-base"
            body={(rowData) => rowData.value.toFixed(3)}
            bodyClassName="text-center text-blue-800p-1"
          />

          <Column
            field="rank"
            header="Rank"
            headerClassName="bg-blue-100 text-blue-900 font-semibold text-base"
            bodyClassName="text-center font-semibold text-blue-900p-1"
          />
        </DataTable>

      </Card>
    </div>
  );
}

// import React from "react";
// import { Card } from "primereact/card";
// import { DataTable } from "primereact/datatable";
// import { Column } from "primereact/column";
// import cemResults from "../constants/cem_results";
// import { TrendingUp, TrendingDown } from "lucide-react";

// export default function CEMSummary() {
//   const result = cemResults[0];

//   const isIncrease = result.cem > 0;
//   const icon = isIncrease ? (
//     <TrendingUp className="w-5 h-5 text-green-600" />
//   ) : (
//     <TrendingDown className="w-5 h-5 text-red-600" />
//   );

//   // ✅ Summary sentence
//   const summaryText = `The elasticity will ${isIncrease ? "increase" : "decrease"} by ${(
//     Math.abs(result.cem * 100)
//   ).toFixed(2)}% due to external macroeconomic factors.`;

//   return (
//     <div className="w-full max-w-5xl mx-auto ">

//       {/* ✅ Single Unified Card */}
//       <Card className="shadow-md border border-blue-200 rounded-2xl bg-blue-50 p-0">
//         <h2 className="text-xl font-semibold text-blue-900 mb-2">
//           Macro-Economic Adjustment Factors (CEM Summary)
//         </h2>
//         {/* ✅ Summary Header */}
//         <div className="flex items-center gap-3 mb-4">
//           {icon}
//           <h2 className="text-lg font-semibold text-blue-900">{summaryText}</h2>
//         </div>

//         {/* ✅ Sub Header */}
//         <p className="text-blue-800 text-sm leading-relaxed mb-6">
//           Macro-economic triggers influence how sensitive consumers are to price
//           changes in the current quarter. Higher CEM values indicate stronger
//           external pressure—such as inflation, commodity shifts, and consumer
//           sentiment—making demand more reactive to pricing.
//         </p>

//         {/* ✅ CEM Score Box */}
//         <div className="p-4 bg-blue-100 rounded-xl border border-blue-300 mb-6">
//           <h4 className="text-md font-semibold text-blue-900 mb-2">
//             Consumer Elasticity Modifier (CEM): {result.cem.toFixed(3)}
//           </h4>

//           {/* <div className="text-lg flex items-center gap-3">
//             <span className="text-blue-800 font-medium">CEM Score:</span>
//             <span className="text-xl font-bold text-blue-700">
//               {result.cem.toFixed(3)}
//             </span>
//           </div> */}

//           <p className="text-blue-900 mt-3 italic leading-relaxed">
//             {result.interpretation}
//           </p>
//         </div>

//         {/* ✅ Table Header */}
//         <h3 className="text-md font-semibold text-blue-900 mb-3">
//           Top Macro-Economic Contributors to CEM
//         </h3>

//         {/* ✅ PrimeReact DataTable */}
//         <DataTable
//           value={result.top_indicators}
//           stripedRows
//           className="rounded-xl overflow-hidden shadow-sm bg-white"
//           tableClassName="min-w-full"
//         >
//           <Column
//             field="indicator"
//             header="Indicator"
//             bodyClassName="font-medium text-blue-900"
//           />
//           <Column
//             field="value"
//             header="Index"
//             body={(rowData) => rowData.value.toFixed(3)}
//             bodyClassName="text-center text-blue-800"
//           />
//           <Column
//             field="difference"
//             header="Impact Weight"
//             body={(rowData) => rowData.difference.toFixed(3)}
//             bodyClassName="text-center text-blue-800"
//           />
//           <Column
//             field="rank"
//             header="Rank"
//             bodyClassName="text-center font-semibold text-blue-900"
//           />
//         </DataTable>
//       </Card>
//     </div>
//   );
// }