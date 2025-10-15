export interface Category {
  ID: number;
  Name: string;
  Name_EN: string;
  Description: string;
  ParentId: number | null;
  CreatedDate: string | null;
  CreatedBy: number;
  ModifiedDate: string | null;
  ModifiedBy: number;
}
