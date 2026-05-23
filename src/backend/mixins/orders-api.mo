import Map "mo:core/Map";
import Common "../types/common";
import OrderTypes "../types/orders";
import OrderLib "../lib/orders";

mixin (
  orders : Map.Map<Common.OrderId, OrderTypes.Order>,
  nextOrderId : Nat,
) {
  public shared ({ caller }) func createOrder(
    email : Text,
    shippingAddress : OrderTypes.ShippingAddress,
    items : [OrderTypes.CartItem],
    total : Nat,
    stripeSessionId : ?Text,
  ) : async Common.OrderId {
    let id = OrderLib.createOrder(orders, nextOrderId, caller, email, shippingAddress, items, total, stripeSessionId);
    nextOrderId += 1;
    id
  };

  public query func getOrder(id : Common.OrderId) : async ?OrderTypes.Order {
    OrderLib.getOrder(orders, id)
  };

  public shared func updateOrderStatus(id : Common.OrderId, status : OrderTypes.OrderStatus) : async Bool {
    OrderLib.updateOrderStatus(orders, id, status)
  };

  public shared ({ caller }) func getUserOrders() : async [OrderTypes.Order] {
    OrderLib.getUserOrders(orders, caller)
  };
};
