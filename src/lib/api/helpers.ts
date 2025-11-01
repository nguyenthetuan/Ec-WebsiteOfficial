// src/lib/api/helpers.ts
export interface ApiResponse<T> {
  Success: boolean;
  Message?: string;
  Data: T;
}

export async function handleApiResponse<T>(res: Response): Promise<T> {
  const json = await res.json();

  // Your backend always returns 200, so check Success flag
  if (json.Success === false) {
    throw new Error(json.Message || "API returned Success = false");
  }

  return json.Data;
}
