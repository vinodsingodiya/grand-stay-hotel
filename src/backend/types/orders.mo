import Common "common";

module {
  public type CartItem = {
    productId : Common.ProductId;
    volume : Nat; // ml
    quantity : Nat;
  };

  public type ShippingAddress = {
    fullName : Text;
    line1 : Text;
    line2 : Text;
    city : Text;
    state : Text;
    postalCode : Text;
    country : Text;
  };

  public type OrderStatus = {
    #pending;
    #paid;
    #shipped;
    #delivered;
    #cancelled;
  };

  public type Order = {
    id : Common.OrderId;
    userPrincipal : Principal;
    email : Text;
    shippingAddress : ShippingAddress;
    items : [CartItem];
    total : Nat; // total in cents
    status : OrderStatus;
    createdAt : Common.Timestamp;
    stripeSessionId : ?Text;
  };
};
