export interface FAQ {
  ID: number;
  Title: string;
  Body: string;
  Tags: string;
  Status: "published" | "draft" | string;
  PublishedDate: string;
  CreatedDate: string;
  CreatedBy: string | null;
  ModifiedDate: string;
  ModifiedBy: string | null;
}
