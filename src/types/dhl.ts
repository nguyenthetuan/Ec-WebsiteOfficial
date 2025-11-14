export interface DHLShipmentPackage {
  productName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  weight: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
}

export interface DHLShipmentRequest {
  orderId: number;
  orderCode: string;
  shipper?: {
    name: string;
    postalCode: string;
    cityName: string;
    countryCode: string;
    addressLine1: string;
    addressLine2?: string;
    email: string;
    phone: string;
  };
  receiver: {
    name: string;
    postalCode: string;
    cityName: string;
    countryCode: string;
    addressLine1: string;
    addressLine2?: string;
    email: string;
    phone: string;
  };
  packages: DHLShipmentPackage[];
  declaredValueCurrency?: string;
  productCode?: string;
}

export interface DHLShipmentResponse {
  success: boolean;
  orderCode: string;
  trackingNumber: string;
  dispatchConfirmationNumber: string;
  serviceType: string;
  totalWeight: {
    value: number;
    unitOfMeasurement: string;
  };
  shipmentCharges: Array<{
    currency: string;
    price: number;
    typeCode: string;
  }>;
  labelUrl: string;
  invoiceUrl?: string;
  estimatedDeliveryDate?: string;
  fullResponse?: any;
}

export interface DHLRateRequest {
  originPostalCode?: string;
  originCityName?: string;
  destinationPostalCode: string;
  destinationCityName?: string;
  destinationCountryCode: string;
  weight: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  plannedShippingDate?: string;
}

export interface DHLRatesBody {
  OriginPostalCode: string;
  OriginCityName: string;
  OriginCountryCode: string;
  DestinationPostalCode: string;
  DestinationCityName: string;
  DestinationCountryCode: string;
  Weight: number;
  Length: number;
  Width: number;
  Height: number;
  PlannedShippingDate: string;
  ProductCode: string;
}

export interface RateData {
  shippingAddress: {
    postalCode: string;
    countryCode: string;
    cityName: string;
  };
  productInfo: {
    weight: number;
    dimensions: {
      length: number;
      width: number;
      height: number;
    };
  };
}
