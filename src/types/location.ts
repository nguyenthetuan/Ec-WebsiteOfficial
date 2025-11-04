export interface Location {
  ID: number;
  UserId: number;
  Address1: string;
  Address2: string;
  City: string;
  State: string;
  Country: string;
  PostalCode: string;
  CreatedDate: string;
  CreatedBy: number;
  ModifiedDate: string;
  ModifiedBy: number;
}

export interface AddLocation {
  UserId: number;
  Address1: string;
  Address2: string;
  City: string;
  State: string;
  Country: string;
  PostalCode: string;
}
