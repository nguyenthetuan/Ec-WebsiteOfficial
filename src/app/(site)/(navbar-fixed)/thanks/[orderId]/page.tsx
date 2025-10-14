import Thanks from "@/components/Thanks";

const ThanksPage = async ({ params }: { params: { orderId: string } }) => {
  const { orderId } = await params;
  return (
    <>
      <Thanks id={Number(orderId)} />
    </>
  );
};
