export interface Location {
  ID: number;
  UserId: number;
  Address1: string;
  Address2: string;
  City: string;
  State: string;
  Country: string;
  PostalCode: string;
  FullName?: string;
  Email?: string;
  Phone?: string;
  PhoneNumber?: string;
  CreatedDate: string;
  CreatedBy: number;
  ModifiedDate: string;
  ModifiedBy: number;
  IsDefault: boolean;
}

export interface AddLocation {
  ID?: number;
  UserId?: number;
  Address1: string;
  Address2: string;
  City: string;
  Country: string;
  PostalCode: string;
}

export interface UpdateLocation {
  ID: number;
  UserId: number;
  Address1: string;
  Address2: string;
  City: string;
  Country: string;
  PostalCode: string;
  IsDefault: boolean;
}
