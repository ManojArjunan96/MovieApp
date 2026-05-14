export type PaymentHistory = {
    id: string;
    title: string;
    date: string;
    amount: string;
    status: "Paid" | "Pending" | "Failed";
};