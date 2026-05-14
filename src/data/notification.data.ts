
import { NotificationSectionType } from "@/models";

export const NOTIFICATIONS_DATA: NotificationSectionType[] = [
  {
    title: "Today",
    data: [
      {
        id: "1",
        title: "New Movie Released",
        message: "The latest Marvel movie is now available to watch.",
        time: "2 hours ago",
        icon: "movie",
        isNew: true,
      },
      {
        id: "2",
        title: "Subscription Successful",
        message: "Your monthly subscription has been activated.",
        time: "4 hours ago",
        icon: "checkCircle",
      },
      {
        id: "3",
        title: "Payment Received",
        message: "Your payment of $9.99 has been processed.",
        time: "5 hours ago",
        icon: "payments",
      },
      {
        id: "4",
        title: "Watchlist Updated",
        message: "A movie in your watchlist is now available.",
        time: "6 hours ago",
        icon: "playlist_addCheck",
      },
    ],
  },
  {
    title: "Earlier",
    data: [
      {
        id: "5",
        title: "Trending Now",
        message: "Top 10 movies trending this week are now updated.",
        time: "Yesterday",
        icon: "trending_up",
      },
      {
        id: "6",
        title: "New Recommendation",
        message: "We found movies you may like.",
        time: "2 days ago",
        icon: "recommend",
      },
      {
        id: "7",
        title: "Profile Updated",
        message: "Your profile information has been updated successfully.",
        time: "3 days ago",
        icon: "person",
      },
      {
        id: "8",
        title: "Password Changed",
        message: "Your password was changed recently.",
        time: "4 days ago",
        icon: "lock",
      },
      {
        id: "9",
        title: "New Feature",
        message: "Explore the new dark mode feature in the app.",
        time: "5 days ago",
        icon: "dark_mode",
      },
      {
        id: "10",
        title: "App Update Available",
        message: "Update the app to enjoy new features and improvements.",
        time: "1 week ago",
        icon: "system_update",
      },
      {
        id: "11",
        title: "Discount Offer",
        message: "Get 20% off on your next subscription.",
        time: "1 week ago",
        icon: "local_offer",
      },
    ],
  },
];