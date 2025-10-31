
import React from "react";
// import { DataTable } from "primereact/datatable";
// import { Column } from "primereact/column";
import { top_5_competitors } from "../constants/top_competitors";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

const TopCompetitorsTable = () => {
  if (!top_5_competitors || top_5_competitors.length === 0) {
    return (
      <div className="text-center text-gray-500 py-6">
        No competitor data available
      </div>
    );
  }

  return (
    <div className="card p-5 shadow-md rounded-2xl bg-blue-50 border border-blue-200 ">

      {/* ✅ Insights Section */}
      <h2 className="text-xl  text-blue-900 font-semibold  mb-3">
        Top Competitor Insights
      </h2>

      <div className="space-y-3 mb-5">

        {/* You are the lowest-priced brand in the category, sitting 24–50% cheaper than most competitors (₹41–₹62/kg). This gives you a strong value advantage among mass consumers.

The large price gap indicates headroom for a minor price increase without losing competitiveness, especially since even the closest competitor (Tiger at ₹41/kg) is 32% more expensive. */}

        <div className="pt-2 bg-blue-50rounded-xl shadow-sm">
          {/* <p className="text-blue-900 font-medium"> Competitors operating in a similar price-per-kg range help identify direct threats. </p> */}
          <ul className="list-disc list-inside space-y-2">
            {/* <li className="text-blue-900 font-semibold">
              Competitors operating in a similar price-per-kg range help identify direct threats.
            </li> */}

            <li className="text-blue-800 text-sm leading-relaxed">
              Brands below ₹40/kg are aggressively priced and often capture high-volume consumers.
            </li>

            <li className="text-blue-800 text-sm leading-relaxed">
              You are the lowest-priced brand in the category, sitting 24-50% cheaper than most competitors (₹41-₹62/kg). This gives you a strong value advantage among mass consumers.
              {/* Any brand priced above ₹45/kg positions itself as premium and competes on quality perception. */}
            </li>
          </ul>
        </div>

        <DataTable
          value={top_5_competitors}
          stripedRows
          responsiveLayout="scroll"
          className="text-sm"
        >
          <Column field="competitor" header="Competitor" />
          <Column field="price_per_kg" header="Price per Kg (₹)" />
        </DataTable>




      </div>

      {/* ✅ Total Competitors count
      <div className="text-sm text-gray-700 mb-2">
        My Top Competitors: <span className="font-semibold">{total_competitors}</span>
      </div>

     
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Top 5 Competitors by Price per Kg
      </h3>

     
      <DataTable
        value={top_5_competitors}
        stripedRows
        responsiveLayout="scroll"
        className="text-sm"
      >
        <Column field="competitor" header="Competitor" />
        <Column field="price_per_kg" header="Price per Kg (₹)" />
      </DataTable> */}
    </div>
  );
};

export default TopCompetitorsTable;


// import React from "react";
// import { DataTable } from "primereact/datatable";
// import { Column } from "primereact/column";
// import { top_5_competitors, total_competitors } from "../constants/top_competitors";

// const TopCompetitorsTable = () => {
//   if (!top_5_competitors || top_5_competitors.length === 0) {
//     return (
//       <div className="text-center text-gray-500 py-6">
//         No competitor data available
//       </div>
//     );
//   }

//   // // Optional: Index column template
//   // const indexTemplate = (_rowData, { rowIndex }) => rowIndex + 1;

//   // // Optional: Colored badge for price per kg
//   // const priceTemplate = (rowData) => {
//   //   const color =
//   //     rowData.price_per_kg < 40
//   //       ? "bg-green-100 text-green-800"
//   //       : rowData.price_per_kg > 45
//   //         ? "bg-red-100 text-red-800"
//   //         : "bg-yellow-100 text-yellow-800";

//   //   return (
//   //     <span
//   //       className={`px-3 py-1 text-sm font-medium rounded-full ${color}`}
//   //     >
//   //       ₹{rowData.price_per_kg}
//   //     </span>
//   //   );
//   // };

//   return (
//     <div className="card p-4 bg-white shadow-md rounded-2xl">
//       <div className='mt-2'>
//               My Top Competitors: {total_competitors}
//             </div>
//       <h3 className="text-lg font-semibold mb-4 text-gray-800">
//         Top 5 Competitors by Price per Kg
//       </h3>

//       <DataTable
//         value={top_5_competitors}
//         stripedRows
//         responsiveLayout="scroll"
//         // paginator
//         // rows={5}
//         className="text-sm"
//       >
//         {/* <Column header="#" body={indexTemplate} style={{ width: "4rem" }} /> */}
//         <Column field="competitor" header="Competitor" />
//         <Column
//           field="price_per_kg"
//           header="Price per Kg (₹)"
//         // body={priceTemplate}
//         // sortable
//         />
//       </DataTable>
//     </div>
//   );
// };

// export default TopCompetitorsTable;
