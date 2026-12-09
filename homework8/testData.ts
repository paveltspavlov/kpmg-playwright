import type { NewRequest } from './types.ts';

export const validRequests: NewRequest[] = [
    {
        id: 1,
        contact: { fullName: "Yavor Yosifov", email: "yavkata@mail.bg", phone: "+359888888888" },
        location: { address: "12 Kokiche", city: "Sofia", postalCode: "1000", country: "Bulgaria" },
        details: { title: "Missing banner", category: "bug", summaryText: "Banner is not visible on homepage", priority: "high" },
        attachments: [{ fileName: "screenshot.png", fileSizeKb: 240, mimeType: "image/png" }]
    },
    {
        id: 2,
        contact: { fullName: "Rosen Ivanov", email: "rosen@rosen.com", phone: "+359-06-0000000" },
        location: { address: "Vladimir Vazov blvd. 5", city: "Sofia", postalCode: "1000", country: "Bulgaria" },
        details: { title: "Background color change", category: "change request", summaryText: "Homepage background should be changed to blue", priority: "low" },
        attachments: []
    },
    {
        id: 3,
        contact: { fullName: "Li Wei", email: "li.wei@example.com", phone: "+86-10-55501003" },
        location: { address: "88 Nanjing Road", city: "Shanghai", postalCode: "200001", country: "China" },
        details: { title: "Clarify password policy", category: "question", summaryText: "Need clarification on minimum password length requirements", priority: "medium" },
        attachments: [{ fileName: "policy.pdf", fileSizeKb: 128, mimeType: "application/pdf" }]
    }
];

export const invalidRequests: any[] = [
    {
        // invalid: missing "contact" object entirely, which is a required field of NewRequest
        id: 4,
        location: { address: "9 Oak Avenue", city: "Denver", postalCode: "80202", country: "USA" },
        details: { title: "Login button unresponsive", category: "bug", summaryText: "Login button does not respond to clicks on mobile", priority: "high" },
        attachments: []
    },
    {
        // invalid: "category" is not one of the allowed literals ("bug" | "change request" | "question")
        id: 5,
        contact: { fullName: "Sara Kim", email: "sara.kim@example.com", phone: "+82-2-5550104" },
        location: { address: "15 Han Street", city: "Seoul", postalCode: "04524", country: "South Korea" },
        details: { title: "Add dark mode toggle", category: "feature", summaryText: "Users requested a toggle to switch between light and dark themes", priority: "low" },
        attachments: []
    },
    {
        // invalid: "fileSizeKb" is a string instead of a number, and "attachments" should be an array, not a single object
        id: 6,
        contact: { fullName: "Tom Becker", email: "tom.becker@example.com", phone: "+49-30-5550105" },
        location: { address: "22 Berlin Str", city: "Berlin", postalCode: "10115", country: "Germany" },
        details: { title: "Export to CSV fails", category: "bug", summaryText: "Exporting large reports to CSV times out", priority: "medium" },
        attachments: { fileName: "log.txt", fileSizeKb: "big", mimeType: "text/plain" }
    }
];
