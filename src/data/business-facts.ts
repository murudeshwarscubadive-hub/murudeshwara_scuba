/**
 * Confirmed operational business facts for Murudeshwar Scuba Dive.
 *
 * Replace each `null` value only with owner-verified facts before publishing.
 * Components read from this file and automatically hide any block/card/sentence
 * whose corresponding field is `null`.
 *
 * Expected field formats:
 * - officeHours: Daily desk/phone support hours string, e.g. "8:00 AM - 8:00 PM" (or null if unconfirmed)
 * - reportingTime: Morning check-in reporting window string on Temple Main Road, e.g. "7:30 AM - 8:30 AM" (or null if unconfirmed)
 * - groupPrice: Verified group rate description string, e.g. "Custom quote from ₹X/person for 10+ divers" (or null to quote on request)
 * - leadInstructor: Verified lead dive instructor profile object (or null, or fields set to null):
 *   - name: Full verified name of the lead instructor, e.g. "Rahul Naik"
 *   - certification: Active certification level and credential ID, e.g. "PADI Open Water Scuba Instructor #123456"
 *   - experienceYears: Verified teaching duration / seasons, e.g. "8+ Years / 1,500+ Guided Dives"
 */
export interface LeadInstructorFacts {
  name: string | null;
  certification: string | null;
  experienceYears: string | null;
}

export interface BusinessFacts {
  officeHours: string | null;
  reportingTime: string | null;
  groupPrice: string | null;
  leadInstructor: LeadInstructorFacts | null;
}

export const businessFacts: BusinessFacts = {
  officeHours: null,
  reportingTime: null,
  groupPrice: null,
  leadInstructor: {
    name: null,
    certification: null,
    experienceYears: null,
  },
};
