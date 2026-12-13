import type { NewRequest } from './types.ts';

export class TestDataFactory {
    private static usedTitles = new Set<string>();
    private static titleCounter = 0;

    static validRequest(overrides?: Partial<NewRequest>): NewRequest {
        const base: NewRequest = {
            id: 1,
            contact: { fullName: "Alice Johnson", email: "alice.johnson@example.com", phone: "+1-555-0101" },
            location: { address: "12 Elm Street", city: "Boston", postalCode: "02108", country: "USA" },
            details: { title: "Missing banner", category: "bug", summaryText: "Banner is not visible on homepage", priority: "high" },
            attachments: [{ fileName: "screenshot.png", fileSizeKb: 240, mimeType: "image/png" }]
        };

        return { ...base, ...overrides };
    }

    static uniqueTitle(): string {
        this.titleCounter++;
        let title = `Request title #${this.titleCounter}`;

        while (this.usedTitles.has(title)) {
            this.titleCounter++;
            title = `Request title #${this.titleCounter}`;
        }

        this.usedTitles.add(title);
        return title;
    }
}
