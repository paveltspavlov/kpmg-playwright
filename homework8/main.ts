import { validRequests, invalidRequests } from './testData.js';
import { TestDataFactory } from './TestDataFactory.js';

console.log("Valid requests:", validRequests.length);
console.log("Invalid requests:", invalidRequests.length);

const defaultRequest = TestDataFactory.validRequest();
const overriddenRequest = TestDataFactory.validRequest({ id: 42 });

console.log(defaultRequest === overriddenRequest); // false, each call returns a fresh object
console.log(defaultRequest.id, overriddenRequest.id);

console.log(TestDataFactory.uniqueTitle());
console.log(TestDataFactory.uniqueTitle());
console.log(TestDataFactory.uniqueTitle());
