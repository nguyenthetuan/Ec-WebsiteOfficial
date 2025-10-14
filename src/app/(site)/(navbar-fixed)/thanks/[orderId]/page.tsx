import Thanks from "@/components/Thanks";

const ThanksPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  return (
    <>
      <Thanks id={Number(id)} />
    </>
  );
};
