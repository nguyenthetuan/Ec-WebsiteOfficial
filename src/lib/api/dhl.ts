
import {
  DHLRateRequest,
  DHLShipmentRequest,
  DHLShipmentResponse,
} from "@/types/dhl";
import { appendSearchParams, formatDHLDateTime } from "@/utils";
import axios from "axios";
import { getLocationById } from "./location";

const DHL_MOCK_API_BASE = "https://api-mock.dhl.com/mydhlapi";
const DHL_CREDENTIALS = {
  key: "demo-key",
  secret: "demo-secret",
  accountNumber: "123456789",
};

const DEFAULT_SHIPPER = {
  name: "Sintecha Co. Ltd",
  postalCode: "1000001",
  cityName: "Tokyo",
  countryCode: "JP",
  addressLine1: "1-2-3 Chiyoda",
  email: "support@sintecha.jp",
  phone: "+81-90-1234-5678",
};

interface RateData {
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

function getBasicAuth(): string {
  return Buffer.from(
    `${DHL_CREDENTIALS.key}:${DHL_CREDENTIALS.secret}`
  ).toString("base64");
}

function getDHLHeaders(messageReference: string): Record<string, string> {
  return {
    "Content-Type": "application/json",
    accept: "application/json",
    "Message-Reference": messageReference,
    "Message-Reference-Date": new Date().toUTCString(),
    "Plugin-Name": "SumixEC",
    "Plugin-Version": "1.0.0",
    "Shipping-System-Platform-Name": "Next.js",
    "Shipping-System-Platform-Version": "14.2",
    "Webstore-Platform-Name": "SumixEC",
    "Webstore-Platform-Version": "1.0.0",
    "x-version": "3.1.0",
    Authorization: `Basic ${getBasicAuth()}`,
  };
}

export async function getDHLRates(params: DHLRateRequest): Promise<any> {
  try {
    const url = new URL(`${DHL_MOCK_API_BASE}/rates`);

    appendSearchParams(url, {
      accountNumber: DHL_CREDENTIALS.accountNumber,
      originCountryCode: "JP",
      originPostalCode: params.originPostalCode || "1000001",
      originCityName: params.originCityName || "Tokyo",
      destinationCountryCode: params.destinationCountryCode,
      destinationPostalCode: params.destinationPostalCode,
      destinationCityName: params.destinationCityName || "",
      weight: params.weight,
      length: params.dimensions?.length || 30,
      width: params.dimensions?.width || 20,
      height: params.dimensions?.height || 10,
      plannedShippingDate:
        params.plannedShippingDate || new Date().toISOString().split("T")[0],
      isCustomsDeclarable: true,
      unitOfMeasurement: "metric",
      nextBusinessDay: false,
      strictValidation: false,
      getAllValueAddedServices: false,
      requestEstimatedDeliveryDate: true,
      estimatedDeliveryDateType: "QDDF",
    });

    const headers = getDHLHeaders(`rates-${Date.now()}`);

    const response = await fetch(url.toString(), {
      method: "GET",
      headers,
    });

    const text = await response.text();

    if (!response.ok) {
      throw new Error(`DHL API error: ${response.status} - ${text}`);
    }

    return text ? JSON.parse(text) : {};
  } catch (error: any) {
    console.error("Error fetching DHL rates:", error);
    throw error;
  }
}

export async function createDHLShipment(
  request: DHLShipmentRequest
): Promise<DHLShipmentResponse> {
  try {
    const shipper = request.shipper || DEFAULT_SHIPPER;

    const totalWeight = request.packages.reduce(
      (sum, pkg) => sum + pkg.weight * pkg.quantity,
      0
    );
    const declaredValue = request.packages.reduce(
      (sum, pkg) => sum + pkg.unitPrice * pkg.quantity,
      0
    );

    const shippingDate = new Date();
    shippingDate.setDate(shippingDate.getDate() + 1);
    const plannedShippingDateTime = formatDHLDateTime(shippingDate);

    const payload = {
      plannedShippingDateAndTime: plannedShippingDateTime,
      pickup: { isRequested: false },
      productCode: request.productCode || "P",
      payerCountryCode: shipper.countryCode,
      accounts: [
        {
          typeCode: "shipper",
          number: DHL_CREDENTIALS.accountNumber,
        },
      ],
      customerDetails: {
        shipperDetails: shipper,
        receiverDetails: request.receiver,
      },
      content: {
        packagesDescription: request.packages
          .map((p) => p.productName)
          .join(", ")
          .substring(0, 50),
        isCustomsDeclarable: true,
        declaredValue: Math.max(1, Math.round(declaredValue)),
        declaredValueCurrency: request.declaredValueCurrency || "USD",
        exportDeclaration: {
          lineItems: request.packages.map((pkg, index) => ({
            number: index + 1,
            description: pkg.description || pkg.productName,
            quantity: pkg.quantity,
            quantityType: "PCS",
            unitPrice: Math.max(1, Math.round(pkg.unitPrice)),
            customsValue: Math.max(1, Math.round(pkg.unitPrice * pkg.quantity)),
            manufacturingCountryCode: "JP",
            weight: {
              netValue: pkg.weight * pkg.quantity,
              grossValue: pkg.weight * pkg.quantity * 1.1,
            },
          })),
        },
      },
      packages: [
        {
          weight: {
            value: Math.max(totalWeight, 0.5),
            unitOfMeasurement: "KG",
          },
          dimensions: {
            length: 30,
            width: 20,
            height: 10,
          },
          customerReferences: [
            {
              value: request.orderCode,
            },
          ],
        },
      ],
      outputImageProperties: {
        printerDPI: 300,
        encodingFormat: "PDF",
        imageOptions: [
          {
            typeCode: "label",
            templateName: "ECOM26_84x99",
            isRequested: true,
          },
        ],
      },
    };

    const headers = getDHLHeaders(
      `shipment-${request.orderCode}-${Date.now()}`
    );
    const url = `${DHL_MOCK_API_BASE}/shipments`;

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();

    if (!response.ok) {
      throw new Error(
        `DHL shipment failed: ${response.status} - ${responseText}`
      );
    }

    const data = responseText ? JSON.parse(responseText) : {};

    return {
      success: true,
      orderCode: request.orderCode,
      trackingNumber: data.shipmentTrackingNumber || data.trackingNumber,
      dispatchConfirmationNumber: data.dispatchConfirmationNumber,
      serviceType: data.shipmentDetails?.serviceType,
      totalWeight: data.shipmentDetails?.totalWeight,
      shipmentCharges: data.shipmentCharges || [],
      labelUrl: data.packages?.[0]?.label?.graphicImage,
      invoiceUrl: data.documents?.find((d: any) => d.typeCode === "invoice")
        ?.content,
      estimatedDeliveryDate: data.estimatedDeliveryDate,
      fullResponse: data,
    };
  } catch (error: any) {
    throw error;
  }
}

export async function getDHLTracking(trackingNumber: string): Promise<any> {
  try {
    const url = `${DHL_MOCK_API_BASE}/shipments/${trackingNumber}/tracking`;
    const headers = getDHLHeaders(`tracking-${trackingNumber}-${Date.now()}`);

    const response = await fetch(url, {
      method: "GET",
      headers,
    });

    const responseText = await response.text();

    if (!response.ok) {
      throw new Error(
        `DHL tracking failed: ${response.status} - ${responseText}`
      );
    }

    return responseText ? JSON.parse(responseText) : {};
  } catch (error: any) {
    throw error;
  }
}

const dataShipperDetails = getLocationById(33);
console.log("dataShipperDetails", dataShipperDetails);

export const getDHLShippingCost = async (data: RateData) => {
  const { shippingAddress, productInfo } = data;
  console.log("SHIPPING ADDRESS: ");
  const postData = {
    customerDetails: {
      shipperDetails: {
        postalCode: "1360082",
        cityName: "Tokyo-to koto ku",
        countryCode: "JP",
      },
      receiverDetails: shippingAddress,
    },
    accounts: [
      {
        typeCode: "shipper",
        number: "589408899",
      },
    ],
    productCode: "P",
    plannedShippingDateAndTime: "2025-11-20T13:00:00GMT+00:00",
    unitOfMeasurement: "metric",
    isCustomsDeclarable: true,
    packages: [{ ...productInfo }],
  };

  const response = await axios.post(
    "https://express.api.dhl.com/mydhlapi/test/rates",
    postData,
    {
      headers: {
        Authorization: "Basic YXBRNnRPOXdUMnFUMGk6SEAyYUsjOXpXXjZuSSQ4dQ==",
      },
    }
  );

  return response.data?.products?.[0];
};
