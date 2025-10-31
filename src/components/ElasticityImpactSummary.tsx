import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface ElasticityImpactProps {
  data: PredictedShareChangeResult;
}

export default function ElasticityImpactSummary({ data }: ElasticityImpactProps) {
  if (!data || data.length < 2) return null;

  const brandStats = data[0];
  const elasticityBlock = data[1];
  const elasticity = elasticityBlock.elasticity_based_prediction;
  const cross = elasticity["cross_volume_changes_%"];

  const priceChange = elasticity["price_change_%"];
  const absPriceChange = Math.abs(priceChange);
  const shareChange = Math.abs(brandStats["Share_Diff_%"]).toFixed(2);
  const brandVolumeChange = elasticity["predicted_volume_change_%"];

  const productName = brandStats.product_name
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase()); // e.g., "PARLE-G_GLUCOSE" → "Parle-G Glucose"


  const BrandTrendIcon =
    brandVolumeChange >= 0 ? (
      <TrendingUp className="w-4 h-4 text-green-600 inline-block ml-1" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500 inline-block ml-1" />
    );

  const action = priceChange < 0 ? "decrease" : "increase";

  const simulationSummary = `
A ${absPriceChange}% ${action} on the price of ${productName} 
would likely result in a ${shareChange}% ${brandStats["Share_Diff_%"] > 0 ? "gain" : "loss"
    } in market share over the next quarter, based on historical elasticity, competitor positioning, and external market triggers.
`.trim();

  const brandSummary =
    brandVolumeChange > 0
      ? `Your brand's volume is expected to increase by ${brandVolumeChange}% due to the price change, resulting in a ${shareChange}% gain in market share.`
      : `Your brand's volume is expected to decline by ${Math.abs(
        brandVolumeChange
      )}% due to the price change, causing a ${shareChange}% drop in market share.`;

  const competitorSummaries = Object.entries(cross).map(([sku, value]) => {
    const competitorBrand = sku.split("_")[0];

    const TrendIcon =
      value >= 0 ? (
        <TrendingUp className="w-4 h-4 text-green-600 inline-block ml-1" />
      ) : (
        <TrendingDown className="w-4 h-4 text-red-500 inline-block ml-1" />
      );

    return {
      brand: competitorBrand,
      impact:
        value > 0
          ? `${competitorBrand} is expected to gain ${value}% volume due to your price change.`
          : `${competitorBrand} is expected to lose ${Math.abs(
            value
          )}% volume due to your price change.`,
      icon: TrendIcon,
    };
  });

  // ✅ Helper for trend colors
  const getTrendColor = (value: number | string) => {
    if (typeof value === "string") value = parseFloat(value);
    return value >= 0 ? "text-green-600" : "text-red-500";
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-6 space-y-6">

      {/* ✅ SIMULATION SUMMARY */}
      <div className="p-5 bg-blue-100 border border-blue-300 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold text-blue-900 mb-2">
          Summary of Pricing Strategy Agent
        </h2>
        <p className="text-blue-900 text-sm leading-relaxed">{simulationSummary}</p>
      </div>

      {/* ✅ METRICS BLOCK (Added Here) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Market Share Metric */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-500 font-medium">Market Share Change</p>
            {brandStats["Share_Diff_%"] >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
          </div>
          <p className={`text-sm font-medium ${getTrendColor(brandStats["Share_Diff_%"])}`}>
            {brandStats["Share_Diff_%"].toFixed(2)}%
          </p>
        </div>

        {/* Market Volume Metric */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-500 font-medium">Market Volume Change</p>
            {brandVolumeChange >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
          </div>
          <p className={`text-sm font-medium ${getTrendColor(brandVolumeChange)}`}>
            {brandVolumeChange}%
          </p>
        </div>
      </div>

      {/* ✅ BRAND ELASTICITY BLOCK */}
      <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold text-blue-900 mb-2 flex items-center">
          My Brand Elasticity
          {elasticity["own_elasticity"] < 0 ? (
            <TrendingUp className="w-4 h-4 text-green-600 ml-2" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-500 ml-2" />
          )}
        </h2>

        <p className="text-blue-900 font-semibold text-base mb-1">
          Elasticity: {elasticity["own_elasticity"].toFixed(3)}
        </p>

        <p className="text-blue-800 text-sm leading-relaxed whitespace-pre-line">
          {elasticity["own_elasticity"] < 0
            ? `Your brand is highly price elastic — a decrease in price generally results in a strong increase in demand, indicating consumers are very responsive to price changes.`
            : `Your brand is price inelastic — demand does not change significantly with price adjustments, suggesting strong brand loyalty or a necessity-driven purchase pattern.`}
        </p>
      </div>


      {/* ✅ Actual brand + competitor impact blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* BRAND */}
        <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-blue-900 mb-2 flex items-center">
            Impact on Your Brand (Elasticity-Based) {BrandTrendIcon}
          </h2>
          <p className="text-blue-800 text-sm leading-relaxed whitespace-pre-line">
            {brandSummary}
          </p>
        </div>

        {/* COMPETITORS */}
        <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">
            Competitor Volume Shifts
          </h2>

          <ul className="list-disc list-inside space-y-2 text-blue-800 text-sm">
            {competitorSummaries.map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="font-semibold text-blue-900">{item.brand}:</span>
                <span className="ml-1">
                  {item.icon} {item.impact}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}





// import React from "react";
// import { TrendingUp, TrendingDown } from "lucide-react";

// interface ElasticityImpactProps {
//   data: PredictedShareChangeResult;
// }

// export default function ElasticityImpactSummary({ data }: ElasticityImpactProps) {
//   if (!data || data.length < 2) return null;

//   const brandStats = data[0];
//   const elasticityBlock = data[1];
//   const elasticity = elasticityBlock.elasticity_based_prediction;
//   const cross = elasticity["cross_volume_changes_%"];

//   const priceChange = elasticity["price_change_%"];
//   const absPriceChange = Math.abs(priceChange);

//   // ✅ Extract brand-level info
//   const productName = brandStats.product_name || "Your Brand";
//   const shareChange = Math.abs(brandStats["Share_Diff_%"]).toFixed(2);
//   const brandVolumeChange = elasticity["predicted_volume_change_%"];

//   // ✅ Determine icon for the brand
//   const BrandTrendIcon =
//     brandVolumeChange >= 0 ? (
//       <TrendingUp className="w-4 h-4 text-green-600 inline-block ml-1" />
//     ) : (
//       <TrendingDown className="w-4 h-4 text-red-500 inline-block ml-1" />
//     );

//   // ✅ Simulation Summary text
//   const action = priceChange < 0 ? "decrease" : "increase";
//   const simulationSummary = `
// A ${absPriceChange}% ${action} on the price of ${productName} 
// would likely result in a ${shareChange}% ${brandStats["Share_Diff_%"] > 0 ? "gain" : "loss"
//     } in market share over the next quarter, based on 
// historical elasticity, competitor positioning, and external market triggers.
// `.trim();

//   // ✅ Brand-level detailed summary
//   const brandSummary =
//     brandVolumeChange > 0
//       ? `Your brand's volume is expected to increase by ${brandVolumeChange}% due to the price change, 
// resulting in a ${shareChange}% gain in market share.`
//       : `Your brand's volume is expected to decline by ${Math.abs(
//         brandVolumeChange
//       )}% due to the price change, causing a ${shareChange}% drop in market share.`;

//   // ✅ Competitor summaries with icons
//   const competitorSummaries = Object.entries(cross).map(([sku, value]) => {
//     const competitorBrand = sku.split("_")[0];
//     const TrendIcon =
//       value >= 0 ? (
//         <TrendingUp className="w-4 h-4 text-green-600 inline-block ml-1" />
//       ) : (
//         <TrendingDown className="w-4 h-4 text-red-500 inline-block ml-1" />
//       );

//     return {
//       brand: competitorBrand,
//       impact:
//         value > 0
//           ? `${competitorBrand} is expected to gain ${value}% volume due to your price change.`
//           : `${competitorBrand} is expected to lose ${Math.abs(
//             value
//           )}% volume due to your price change.`,
//       icon: TrendIcon,
//     };
//   });

//   return (
//     <div className="w-full max-w-5xl mx-auto mt-6 space-y-6">

//       {/* ✅ SIMULATION SUMMARY */}
//       <div className="p-5 bg-blue-100 border border-blue-300 rounded-xl shadow-sm">
//         <h2 className="text-xl font-semibold text-blue-900 mb-2">Summary of Pricing Strategy Agent</h2>

//         <p className="text-blue-900 text-sm leading-relaxed">
//           {simulationSummary}
//         </p>
//       </div>


//       {/* ✅ Side-by-side layout */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//         {/* ✅ BRAND IMPACT */}
//         <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
//           <h2 className="text-lg font-semibold text-blue-900 mb-2 flex items-center">
//             Impact on Your Brand (Elasticity-Based) {BrandTrendIcon}
//           </h2>

//           <p className="text-blue-800 text-sm leading-relaxed whitespace-pre-line">
//             {brandSummary}
//           </p>
//         </div>

//         {/* ✅ COMPETITOR IMPACT */}
//         <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
//           <h2 className="text-lg font-semibold text-blue-900 mb-3">
//             Competitor Volume Shifts
//           </h2>

//           <ul className="list-disc list-inside space-y-2 text-blue-800 text-sm">
//             {competitorSummaries.map((item, idx) => (
//               <li key={idx} className="flex items-start">
//                 <span className="font-semibold text-blue-900">{item.brand}:</span>
//                 <span className="ml-1">{item.icon} {item.impact}</span>

//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>

//     </div>
//   );
// }

