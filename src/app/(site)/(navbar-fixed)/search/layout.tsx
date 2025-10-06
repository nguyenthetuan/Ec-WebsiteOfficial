import SearchTabs from "@/components/ProductSearch/SearchTabs";

export default function Layout({ children }) {
  return (
    <>
      <SearchTabs />
      {children}
    </>
  );
}
