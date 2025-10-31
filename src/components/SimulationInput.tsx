import { useState } from "react";
import { Loader2, Send } from "lucide-react";

import FilterInputs from "./FilterInputs";
import { QueryType, UserQuery, userQueries } from "../constants/userQueries";
import { detectQuestion } from "../lib/detectQuestion";

import { InputTextarea } from "primereact/inputtextarea";
import { Button } from "primereact/button";

interface SimulationInputProps {
  onSubmit: (query: UserQuery) => void;
  isLoading: boolean;
  showPricingLevers: boolean;
}

export default function SimulationInput({
  onSubmit,
  isLoading,
  showPricingLevers,
}: SimulationInputProps) {
  const MAIN_QUESTION_LABEL = userQueries.find((q) => q.value === QueryType.MAIN_QUESTION)?.label || "";

  const [query, setQuery] = useState("");
  // ✅ Price Slider State
  const [priceChange, setPriceChange] = useState(0);

  function buildMarketShareQuery(percent: number) {
    const absValue = Math.abs(percent);
    const action = percent < 0 ? "decrease" : "increase";

    return `If I ${action} the price of my product by ${absValue}%, how much market share change?`;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    let cleanLabel = query.trim();
    const detected = detectQuestion(cleanLabel);
    const querySelected = userQueries.find((q) => q.value === detected);
    console.log("--querySelected", querySelected, cleanLabel)

    if (querySelected) {
      if (querySelected.value === QueryType.MARKET_SHARE_CHANGE) {
        cleanLabel = buildMarketShareQuery(priceChange)

      }
      const updatedInput = { ...querySelected, label: cleanLabel };

      await onSubmit(updatedInput);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">

        {/* ✅ 1. Filters always shown */}
        <FilterInputs priceChange={priceChange} setPriceChange={setPriceChange} />

        {/* ✅ 2. MAIN QUESTION CLICKABLE */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setQuery(MAIN_QUESTION_LABEL)}
            className="text-left w-full transition-all
            text-xs px-4 py-2 bg-white border border-slate-200 hover:bg-blue-50 hover:border-blue-400 rounded-lg shadow-sm disabled:opacity-50"
          >
            {/* <span className="font-semibold text-blue-700">Main Question:</span> */}
            {/* <br /> */}
            <span>{MAIN_QUESTION_LABEL}</span>
          </button>
        </div>

        {/* ✅ 3. InputTextarea (UNCHANGED) */}
        <InputTextarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a business question..."
          rows={3}
          disabled={isLoading}
          autoResize
          className="w-full mt-4 p-inputtext-lg border-2 border-slate-200 
           focus:border-blue-500 focus:ring-2 focus:ring-blue-200
           px-6 py-4 pr-14 text-base rounded-2xl transition-all resize-none"
        />

        {/* ✅ 4. Submit Button (UNCHANGED) */}
        <Button
          type="submit"
          disabled={!query.trim() || isLoading}
          className="absolute right-3 bottom-3 !p-0 rounded-xl shadow-md"
        >
          <div className="p-3 flex justify-center items-center">
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </div>
        </Button>
      </form>

      {/* ✅ 5. Pricing Levers appear only after submit */}
      {showPricingLevers && (
        <div className="mt-8 space-y-5">
          <h2 className="text-md font-semibold text-gray-800">
            In order to design the pricing strategy, let us look at the below levers:
          </h2>

          {
            userQueries.map(query => {
              if (query.value === QueryType.MAIN_QUESTION) return null;
              return (
                // <div  className="text-xs px-4 py-2 bg-white border border-slate-200 text-left hover:bg-blue-50 hover:border-blue-400 rounded-lg shadow-sm disabled:opacity-50">
                <button
                  key={query.value}
                  type="button"
                  onClick={() => setQuery(query.label)}
                  className="text-xs mx-1 px-2 py-2 bg-white border border-slate-200 text-left hover:bg-blue-50 hover:border-blue-400 rounded-lg shadow-sm disabled:opacity-50"
                >
                  <span>{query.label}</span>
                </button>
                // </div>
              )
            })
          }


        </div>
      )}
    </div>
  );
}


// import { useState } from "react";
// import { Loader2, Send } from "lucide-react";

// import FilterInputs from "./FilterInputs";
// import { UserQuery, userQueries } from "../constants/userQueries";
// import { detectQuestion } from "../lib/detectQuestion";

// import { InputTextarea } from "primereact/inputtextarea";
// import { Button } from "primereact/button";

// interface SimulationInputProps {
//   onSubmit: (query: UserQuery) => void;
//   isLoading: boolean;
// }

// export default function SimulationInput({
//   onSubmit,
//   isLoading,
// }: SimulationInputProps) {
//   const [query, setQuery] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//     console.log({ query })
//     e.preventDefault();
//     if (query?.trim() && !isLoading) {
//       const cleanLabel = query.trim();

//       const detected = detectQuestion(cleanLabel);
//       const querySelected = userQueries.find((q) => q.value === detected);
//       console.log({ detected, querySelected })

//       if (detected && querySelected) {
//         const updatedInput = {
//           ...querySelected,
//           label: cleanLabel
//         }
//         await onSubmit(updatedInput);
//       }

//     }
//   };

//   const handleInputChange = (value: string) => {
//     setQuery(value)
//   };

//   return (
//     <div className="w-full max-w-5xl mx-auto">
//       <form onSubmit={handleSubmit} className="relative">
//         {/* ✅ PrimeReact Select Inputs */}
//         <FilterInputs />

//         {/* ✅ PrimeReact InputTextarea */}
//         <InputTextarea
//           value={query || ""}
//           onChange={(e) => handleInputChange(e.target.value)}
//           placeholder="Ask a business question...  
// (e.g., “If I increase the price of Product X by 5%, how much market share will I lose?”)"
//           rows={3}
//           disabled={isLoading}
//           autoResize
//           className="w-full p-inputtext-lg border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200
//            px-6 py-4 pr-14 text-base rounded-2xl focus:outline-none transition-all resize-none"
//         />

//         {/* ✅ PrimeReact Button */}
//         <Button
//           type="submit"
//           disabled={!query?.trim() || isLoading}
//           className="absolute right-3 bottom-3 !p-0 rounded-xl shadow-md"
//         >
//           <div className="p-3 flex justify-center items-center">
//             {isLoading ? (
//               <Loader2 className="w-5 h-5 animate-spin" />
//             ) : (
//               <Send className="w-5 h-5" />
//             )}
//           </div>
//         </Button>
//       </form>

//       {/* ✅ Suggested Example Queries */}
//       <div className="mt-6">
//         <p className="text-sm font-medium text-slate-600 mb-3">
//           Try these examples:
//         </p>

//         <div className="flex flex-wrap gap-2">
//           {userQueries.map((example, idx) => (
//             <Button
//               key={idx}
//               disabled={isLoading}
//               onClick={() => setQuery(example.label)}
//               className="text-xs px-4 py-2 bg-white border border-slate-200 text-left hover:bg-blue-50 hover:border-blue-400 rounded-lg shadow-sm disabled:opacity-50"
//             >
//               {example.label}
//             </Button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
