import type { FCMNotificationPayload } from "@/lib/store/fcmSlice";
import type {
  NotificationApiResponse,
  NotificationPayloadJson,
} from "@/types/notifications";

const safeParsePayload = (
  payload?: string | null
): NotificationPayloadJson => {
  if (!payload) return {};
  try {
    return JSON.parse(payload) as NotificationPayloadJson;
  } catch (error) {
    console.warn("Failed to parse notification payload", error);
    return {};
  }
};

const toStringValue = (value?: string | number | null): string | undefined => {
  if (value === undefined || value === null) return undefined;
  return String(value);
};

export const mapNotificationToFCM = (
  notification: NotificationApiResponse
): FCMNotificationPayload => {
  const parsedPayload = safeParsePayload(notification.PayloadJson);

  const paymentLink =
    parsedPayload.paymentLink ?? notification.PaymentLink ?? undefined;

  const amount =
    parsedPayload.amount ??
    (typeof notification.Amount === "number"
      ? notification.Amount.toFixed(2)
      : undefined);

  const warehouseItemId =
    parsedPayload.warehouseItemId ??
    notification.WarehouseItemId ??
    undefined;

  const dataEntries: [string, string | undefined][] = [
    ["type", toStringValue(parsedPayload.type ?? notification.NotificationType)],
    ["warehouseItemId", toStringValue(warehouseItemId)],
    ["paymentLink", paymentLink],
    ["amount", toStringValue(amount)],
    ["orderCode", toStringValue(parsedPayload.orderCode)],
  ];

  const data = Object.fromEntries(
    dataEntries.filter(([, value]) => value !== undefined)
  ) as Record<string, string>;

  return {
    id: String(notification.ID),
    title: notification.Title ?? "Notification",
    body: notification.Message ?? "",
    data,
    receivedAt: notification.CreatedDate ?? new Date().toISOString(),
    read: Boolean(notification.IsRead),
  };
};

