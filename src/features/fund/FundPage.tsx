import { useDisclosure } from "@heroui/modal";
import { CreateFundModal } from "./components/CreateFundModal/CreateFundModal";
import { fundMock } from "./mock";
import { FundPageHeader } from "./components/FundPageHeader";
import { FundSearchBar } from "./components/FundSearchBar";
import { FundList } from "./components/FundList";

export default function FundPage() {
  const { isOpen, onOpenChange, onOpen } = useDisclosure();

  return (
    <section className="grid gap-3 px-2 pt-3 pb-10">
      <FundPageHeader onCreateFund={onOpen} />
      <div className="px-6 mt-3 space-y-8">
        <FundSearchBar />
        <FundList funds={fundMock} onCreateFund={onOpen} />
      </div>
      <span className="text-sm text-gray-500 text-center">
        Mostrando {fundMock.length} de {fundMock.length} fondos
      </span>
      <CreateFundModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </section>
  );
}
