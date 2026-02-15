import type { Fund } from "@/types";
import { CreateFundCard } from "./CreateFundCard";
import { FundGlassmorphismCard } from "./FundGlassmorphismCard";

interface FundListProps {
  funds: Fund[];
  onCreateFund: () => void;
}

export const FundList = ({ funds, onCreateFund }: FundListProps) => {
  return (
    <div className="space-y-8">
      {funds.map((fund, index) => (
        <FundGlassmorphismCard key={fund.id ?? index} {...fund} />
      ))}
      <CreateFundCard onPress={onCreateFund} />
    </div>
  );
};
