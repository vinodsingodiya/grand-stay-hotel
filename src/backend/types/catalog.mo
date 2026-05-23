import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type Volume = {
    ml : Nat;
    price : Nat; // price in cents
  };

  public type Product = {
    id : Common.ProductId;
    name : Text;
    brand : Text;
    description : Text;
    scentFamily : Text;
    topNotes : [Text];
    heartNotes : [Text];
    baseNotes : [Text];
    price : Nat; // base price in cents (lowest volume)
    volumes : [Volume];
    occasions : [Text];
    image : Storage.ExternalBlob;
    rating : Nat; // stored as rating * 10, e.g. 45 = 4.5
    reviewCount : Nat;
    isFeatured : Bool;
    isNewArrival : Bool;
  };

  public type Review = {
    id : Common.ReviewId;
    productId : Common.ProductId;
    reviewerName : Text;
    rating : Nat; // 1–5
    text : Text;
    createdAt : Common.Timestamp;
  };

  public type WishlistItem = {
    productId : Common.ProductId;
  };
};
