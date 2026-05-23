import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Common "../types/common";
import InquiryTypes "../types/inquiries";

module {
  public type ContactInquiry = InquiryTypes.ContactInquiry;
  public type CreateInquiryRequest = InquiryTypes.CreateInquiryRequest;

  public func submitInquiry(
    inquiries : Map.Map<Common.InquiryId, ContactInquiry>,
    nextId : Nat,
    req : CreateInquiryRequest,
  ) : (ContactInquiry, Nat) {
    let id = nextId;
    let inquiry : ContactInquiry = {
      id;
      name = req.name;
      email = req.email;
      subject = req.subject;
      message = req.message;
      createdAt = Time.now();
    };
    inquiries.add(id, inquiry);
    (inquiry, nextId + 1);
  };

  public func listInquiries(inquiries : Map.Map<Common.InquiryId, ContactInquiry>) : [ContactInquiry] {
    inquiries.values().toArray();
  };
};
