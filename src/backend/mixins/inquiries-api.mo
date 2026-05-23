import Map "mo:core/Map";
import Common "../types/common";
import InquiryTypes "../types/inquiries";
import InquiriesLib "../lib/inquiries";

mixin (inquiries : Map.Map<Common.InquiryId, InquiryTypes.ContactInquiry>) {

  public shared func submitInquiry(req : InquiryTypes.CreateInquiryRequest) : async InquiryTypes.ContactInquiry {
    let nextId = inquiries.size();
    let (inquiry, _) = InquiriesLib.submitInquiry(inquiries, nextId, req);
    inquiry;
  };

  public query func getInquiries() : async [InquiryTypes.ContactInquiry] {
    InquiriesLib.listInquiries(inquiries);
  };
};
