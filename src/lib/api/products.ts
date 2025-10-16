import { handleApiResponse } from "./helpers";

const BASE_URL = `${process.env.NEXT_PUBLIC_BASE_URL}api/Product`;

interface SearchParams {
  categoryId?: string;
  nameSearch?: string;
  market?: string;
  pageIndex: string;
  pageSize: string;
}

export async function getAllProducts(params: SearchParams) {
  const query = new URLSearchParams();

  if (params.categoryId !== undefined)
    query.append("categoryId", String(params.categoryId));
  if (params.nameSearch) query.append("nameSearch", params.nameSearch);
  if (params.market) query.append("market", params.market);
  if (params.pageIndex) query.append("pageIndex", String(params.pageIndex));
  if (params.pageSize) query.append("pageSize", String(params.pageSize));

  const res = await fetch(`${BASE_URL}/getProductPaging?${query}`, {
    next: { revalidate: 120 },
  });

  return await handleApiResponse(res);
}

export async function getProductDetail(id: string) {
  const res = await fetch(`${BASE_URL}/getProductDetail?id=${id}`, {
    next: { revalidate: 60 },
    cache: "force-cache",
  });

  return await handleApiResponse(res);
}
