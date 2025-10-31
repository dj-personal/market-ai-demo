import React from "react";

export default function WhiteSpaceAnalysis() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-6">

      {/* Header */}
      <h2 className="text-xl font-bold text-blue-900 mb-3">
        Potential New SKUs for Parle-G Expansion
      </h2>

      {/* Insights Box */}
      <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">

        <ul className="list-disc list-inside text-blue-800 space-y-3 text-sm leading-relaxed">

          <li>
            <span className="font-semibold text-blue-900">700 g–800 g family packs</span> —  
            a major whitespace since <span className="font-semibold">Tiger offers these sizes but Parle-G does not</span>.  
            Strong opportunity to enter the 
            <span className="font-medium text-blue-900"> value-driven large-pack segment</span> with competitive 
            <span className="font-semibold"> ₹40–₹45/kg </span> pricing.
          </li>

          <li>
            <span className="font-semibold text-blue-900">1000 g (1 kg) bulk pack</span> —  
            already present in <span className="font-semibold">Sunfeast</span>.  
            Parle-G can target this SKU to capture 
            <span className="font-medium text-blue-900"> institutional buyers and large households</span>  
            who prefer economical yet trusted bulk packs.
          </li>

          <li>
            <span className="font-semibold text-blue-900">150 g mid-size SKU</span> —  
            Sunfeast offers a <span className="font-semibold">158 g</span> variant; Parle-G has a gap between  
            <span className="font-semibold">130 g and 267 g</span>.  
            Adding this pack helps capture 
            <span className="font-medium text-blue-900">daily family consumption & on-the-go buyers</span>.
          </li>

        </ul>
      </div>
    </div>
  );
}
