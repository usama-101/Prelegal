export type TermOption = "expires" | "perpetual";

export interface PartyInfo {
  name: string;
  title: string;
  company: string;
  noticeAddress: string;
}

export interface NdaFormData {
  purpose: string;
  effectiveDate: string;
  mndaTermType: TermOption;
  mndaTermYears: string;
  confidentialityTermType: TermOption;
  confidentialityTermYears: string;
  governingLaw: string;
  jurisdiction: string;
  modifications: string;
  party1: PartyInfo;
  party2: PartyInfo;
}

export const EMPTY_PARTY: PartyInfo = {
  name: "",
  title: "",
  company: "",
  noticeAddress: "",
};

export const DEFAULT_NDA_DATA: NdaFormData = {
  purpose:
    "Evaluating whether to enter into a business relationship with the other party.",
  effectiveDate: "",
  mndaTermType: "expires",
  mndaTermYears: "1",
  confidentialityTermType: "expires",
  confidentialityTermYears: "1",
  governingLaw: "",
  jurisdiction: "",
  modifications: "",
  party1: { ...EMPTY_PARTY },
  party2: { ...EMPTY_PARTY },
};
