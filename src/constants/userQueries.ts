

export enum QueryType {
  MAIN_QUESTION = "MAIN_QUESTION",
  MARKET_SHARE_CHANGE = "MARKET_SHARE_CHANGE",
  PRICE_PACK_ARCHITECTURE = "PRICE_PACK_ARCHITECTURE",
  SKU_INSIGHTS = "SKU_INSIGHTS",
}

export type UserQuery = {
  label: string;
  value: QueryType;
}

// What should be the pricing strategy for this SKU in this quarter?
// Answer - In order to design the pricing strategy, let us look at the below levers

// Pricing lever 1 then below questions
// Pricing lever 1: Visualise the price pack architecture of my brand
// Pricing lever 2: What are the SKU whitespaces for my brand as compared to my closest competitors?
// Pricing lever 3: Pricing lever 3: Evaluate change in market share based on the desired price change? 
// Break the impact down based on 1) brand's elasticity, 2)competitor moves and 3)macro economic triggers

export const userQueries = [
  { label: 'What should be the pricing strategy for this SKU in this quarter?', value: QueryType.MAIN_QUESTION },


  { label: 'Visualise the price pack architecture of my brand', value: QueryType.PRICE_PACK_ARCHITECTURE },
  { label: 'What are the SKU whitespaces for my brand as compared to my closest competitors?', value: QueryType.SKU_INSIGHTS },
  { label: 'Evaluate change in market share based on the desired price change? ', value: QueryType.MARKET_SHARE_CHANGE },
  // 'What happens if we launch a new product in Q2?',
  // 'How will reducing marketing spend by 20% affect sales?',
];

