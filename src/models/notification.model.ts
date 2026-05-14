import { IconKey } from "@/constants";


export type NotificationItemType = {
  id: string;
  title: string;
  message: string;
  time: string;
  icon: IconKey;
  isNew?: boolean;
};

export type NotificationSectionType = {
  title: string;
  data: NotificationItemType[];
};

