import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { RecentTransactionsTable } from "./RecentTransactionTable/RecentTransactionsTable";

export const RecentTransactionsCard = () => {
  return (
    <Card className="py-5 mb-4">
      <CardHeader className="px-8">
        <h3 className="text-2xl font-bold">Transacciones Recientes</h3>
      </CardHeader>
      <Divider />
      <CardBody>
        <RecentTransactionsTable />
      </CardBody>
      <Divider />
      <CardFooter className="justify-center">
        <h4 className="text-primary text-xl font-bold ">
          Ver Todas las Transacciones
        </h4>
      </CardFooter>
    </Card>
  );
};
