export type ContactDetails = {
    fullName: string;
    email: string;
    phone: string;
};

export type Location = {
    address: string;
    city: string;
    postalCode: string;
    country: string;
};

export type RequestDetails = {
    title: string;
    category: "bug" | "change request" | "question";
    summaryText: string;
    priority: "low" | "medium" | "high";
};

export type Attachment = {
    fileName: string;
    fileSizeKb: number;
    mimeType: string;
};

export type NewRequest = {
    id: number;
    contact: ContactDetails;
    location: Location;
    details: RequestDetails;
    attachments: Attachment[];
};
