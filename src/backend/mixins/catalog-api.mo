import Map "mo:core/Map";
import Common "../types/common";
import CatalogTypes "../types/catalog";
import CatalogLib "../lib/catalog";

mixin (
  products : Map.Map<Common.ProductId, CatalogTypes.Product>,
  reviews : Map.Map<Common.ReviewId, CatalogTypes.Review>,
  wishlists : Map.Map<Common.UserId, Map.Map<Common.ProductId, Bool>>,
  nextReviewId : Nat,
) {
  public query func getProducts() : async [CatalogTypes.Product] {
    CatalogLib.getAll(products)
  };

  public query func getProduct(id : Common.ProductId) : async ?CatalogTypes.Product {
    CatalogLib.getById(products, id)
  };

  public query func getFeaturedProducts() : async [CatalogTypes.Product] {
    CatalogLib.getFeatured(products)
  };

  public query func getNewArrivals() : async [CatalogTypes.Product] {
    CatalogLib.getNewArrivals(products)
  };

  public query func searchProducts(searchTerm : Text) : async [CatalogTypes.Product] {
    CatalogLib.search(products, searchTerm)
  };

  public query func getProductReviews(productId : Common.ProductId) : async [CatalogTypes.Review] {
    CatalogLib.getReviews(reviews, productId)
  };

  public shared func addReview(productId : Common.ProductId, reviewerName : Text, rating : Nat, text : Text) : async Common.ReviewId {
    let id = nextReviewId;
    nextReviewId += 1;
    CatalogLib.addReview(reviews, products, id, productId, reviewerName, rating, text)
  };

  public shared ({ caller }) func getWishlist() : async [CatalogTypes.Product] {
    CatalogLib.getWishlist(wishlists, products, caller)
  };

  public shared ({ caller }) func addToWishlist(productId : Common.ProductId) : async () {
    CatalogLib.addToWishlist(wishlists, caller, productId)
  };

  public shared ({ caller }) func removeFromWishlist(productId : Common.ProductId) : async () {
    CatalogLib.removeFromWishlist(wishlists, caller, productId)
  };
};
