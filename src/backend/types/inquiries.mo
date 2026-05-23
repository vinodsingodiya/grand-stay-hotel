import Common "common";

module {
  public type ContactInquiry = {
    id : Common.InquiryId;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateInquiryRequest = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
  };
};
