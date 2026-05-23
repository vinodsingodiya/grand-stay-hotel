import Map "mo:core/Map";
import Time "mo:core/Time";
import Common "../types/common";
import OrderTypes "../types/orders";

module {
  public func createOrder(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
    nextId : Nat,
    caller : Principal,
    email : Text,
    shippingAddress : OrderTypes.ShippingAddress,
    items : [OrderTypes.CartItem],
    total : Nat,
    stripeSessionId : ?Text,
  ) : Common.OrderId {
    let id = nextId;
    let order : OrderTypes.Order = {
      id;
      userPrincipal = caller;
      email;
      shippingAddress;
      items;
      total;
      status = #pending;
      createdAt = Time.now();
      stripeSessionId;
    };
    orders.add(id, order);
    id
  };

  public func getOrder(orders : Map.Map<Common.OrderId, OrderTypes.Order>, id : Common.OrderId) : ?OrderTypes.Order {
    orders.get(id)
  };

  public func getUserOrders(orders : Map.Map<Common.OrderId, OrderTypes.Order>, caller : Principal) : [OrderTypes.Order] {
    orders.values().filter(func(o) { o.userPrincipal == caller }).toArray()
  };

  public func updateOrderStatus(
    orders : Map.Map<Common.OrderId, OrderTypes.Order>,
    id : Common.OrderId,
    status : OrderTypes.OrderStatus,
  ) : Bool {
    switch (orders.get(id)) {
      case null { false };
      case (?o) {
        orders.add(id, { o with status });
        true
      };
    }
  };
};
