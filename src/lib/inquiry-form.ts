export type InquiryFieldName =
  | "name"
  | "email"
  | "projectType"
  | "budget"
  | "timeline"
  | "message";

export interface InquiryFormState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<InquiryFieldName, string>>;
  submittedAt: number | null;
}

export const initialInquiryFormState: InquiryFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
  submittedAt: null,
};
