import request from "@/service/request";
import type { NotificationApiResponse } from "@/types/notifications";

type NotificationResponseShape =
  | NotificationApiResponse[]
  | {
      Data?: NotificationApiResponse[] | { Data?: NotificationApiResponse[] };
      data?: NotificationApiResponse[] | { data?: NotificationApiResponse[] };
    };

const extractNotifications = (
  payload: NotificationResponseShape
): NotificationApiResponse[] => {
  if (Array.isArray(payload)) return payload;

  const tryExtract = (source: unknown) => {
    if (!source) return undefined;
    if (Array.isArray(source)) return source as NotificationApiResponse[];
    if (typeof source === "object") {
      const candidate = source as {
        Data?: NotificationApiResponse[];
        data?: NotificationApiResponse[];
      };
      if (Array.isArray(candidate.Data)) return candidate.Data;
      if (Array.isArray(candidate.data)) return candidate.data;
    }
    return undefined;
  };

  return (
    tryExtract(payload?.Data) ||
    tryExtract(payload?.data) ||
    tryExtract((payload?.Data as { Data?: NotificationApiResponse[] })?.Data) ||
    tryExtract((payload?.data as { data?: NotificationApiResponse[] })?.data) ||
    []
  );
};

export const getNotificationsByUser = async (
  userId: number
): Promise<NotificationApiResponse[]> => {
  const response = await request.get<NotificationResponseShape>(
    "/api/Notification/get-by-user",
    {
      userId,
    }
  );

  return extractNotifications(response);
};

