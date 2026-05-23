import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";
import Types "../types/catalog";
import Common "../types/common";

module {
  // ── helpers ───────────────────────────────────────────────────────────────

  func makeBlob(url : Text) : Storage.ExternalBlob {
    Text.encodeUtf8(url)
  };

  // ── catalog queries ────────────────────────────────────────────────────────

  public func getAll(products : Map.Map<Common.ProductId, Types.Product>) : [Types.Product] {
    products.values().toArray()
  };

  public func getById(products : Map.Map<Common.ProductId, Types.Product>, id : Common.ProductId) : ?Types.Product {
    products.get(id)
  };

  public func getFeatured(products : Map.Map<Common.ProductId, Types.Product>) : [Types.Product] {
    products.values().filter(func(p) { p.isFeatured }).toArray()
  };

  public func getNewArrivals(products : Map.Map<Common.ProductId, Types.Product>) : [Types.Product] {
    products.values().filter(func(p) { p.isNewArrival }).toArray()
  };

  public func search(products : Map.Map<Common.ProductId, Types.Product>, searchTerm : Text) : [Types.Product] {
    let lower = searchTerm.toLower();
    products.values().filter(func(p) {
      p.name.toLower().contains(#text lower) or
      p.brand.toLower().contains(#text lower) or
      p.description.toLower().contains(#text lower) or
      p.scentFamily.toLower().contains(#text lower)
    }).toArray()
  };

  // ── reviews ────────────────────────────────────────────────────────────────

  public func getReviews(reviews : Map.Map<Common.ReviewId, Types.Review>, productId : Common.ProductId) : [Types.Review] {
    reviews.values().filter(func(r) { r.productId == productId }).toArray()
  };

  public func addReview(
    reviews : Map.Map<Common.ReviewId, Types.Review>,
    products : Map.Map<Common.ProductId, Types.Product>,
    nextId : Nat,
    productId : Common.ProductId,
    reviewerName : Text,
    rating : Nat,
    body : Text,
  ) : Common.ReviewId {
    let id = nextId;
    let review : Types.Review = {
      id;
      productId;
      reviewerName;
      rating;
      text = body;
      createdAt = Time.now();
    };
    reviews.add(id, review);

    // update aggregate rating on product
    switch (products.get(productId)) {
      case (?p) {
        let newCount = p.reviewCount + 1;
        // running average stored as rating * 10
        let newRating = (p.rating * p.reviewCount + rating * 10) / newCount;
        products.add(productId, { p with rating = newRating; reviewCount = newCount });
      };
      case null {};
    };
    id
  };

  // ── wishlist ───────────────────────────────────────────────────────────────

  public func getWishlist(
    wishlists : Map.Map<Common.UserId, Map.Map<Common.ProductId, Bool>>,
    products : Map.Map<Common.ProductId, Types.Product>,
    caller : Common.UserId,
  ) : [Types.Product] {
    switch (wishlists.get(caller)) {
      case null { [] };
      case (?wl) {
        wl.keys().filterMap<Common.ProductId, Types.Product>(func(pid) {
          products.get(pid)
        }).toArray()
      };
    }
  };

  public func addToWishlist(
    wishlists : Map.Map<Common.UserId, Map.Map<Common.ProductId, Bool>>,
    caller : Common.UserId,
    productId : Common.ProductId,
  ) {
    switch (wishlists.get(caller)) {
      case null {
        let wl = Map.empty<Common.ProductId, Bool>();
        wl.add(productId, true);
        wishlists.add(caller, wl);
      };
      case (?wl) {
        wl.add(productId, true);
      };
    }
  };

  public func removeFromWishlist(
    wishlists : Map.Map<Common.UserId, Map.Map<Common.ProductId, Bool>>,
    caller : Common.UserId,
    productId : Common.ProductId,
  ) {
    switch (wishlists.get(caller)) {
      case null {};
      case (?wl) { wl.remove(productId) };
    }
  };

  // ── seed data ──────────────────────────────────────────────────────────────

  public func seedProducts(products : Map.Map<Common.ProductId, Types.Product>, startId : Nat) : Nat {
    let seed : [(
      Text, Text, Text, Text,       // name, brand, description, scentFamily
      [Text], [Text], [Text],        // topNotes, heartNotes, baseNotes
      Nat, [Types.Volume],           // price, volumes
      [Text],                        // occasions
      Bool, Bool,                    // isFeatured, isNewArrival
    )] = [
      // ── Chanel ──────────────────────────────────────────────────────────────
      (
        "Chance Eau Tendre", "Chanel",
        "A fresh and sensual floral fragrance with a light watery trail.",
        "Floral",
        ["Grapefruit", "Quince"], ["Jasmine", "Iris"], ["Musk", "White Amber"],
        8500,
        [{ ml = 50; price = 8500 }, { ml = 100; price = 13500 }, { ml = 150; price = 17000 }],
        ["Daytime", "Spring", "Summer"],
        true, false,
      ),
      (
        "N°5 Eau de Parfum", "Chanel",
        "The iconic floral-aldehyde legend — timeless femininity in a bottle.",
        "Floral",
        ["Aldehydes", "Neroli", "Bergamot"], ["Jasmine", "Rose", "Ylang-Ylang"], ["Sandalwood", "Vetiver", "Amber"],
        11000,
        [{ ml = 35; price = 11000 }, { ml = 50; price = 15500 }, { ml = 100; price = 22000 }],
        ["Evening", "Special Occasion", "Winter"],
        true, false,
      ),
      (
        "Bleu de Chanel", "Chanel",
        "A woody aromatic fragrance for men with a free, determined spirit.",
        "Woody",
        ["Citrus", "Mint", "Pink Pepper"], ["Ginger", "Nutmeg", "Jasmine"], ["Cedar", "Sandalwood", "Patchouli"],
        9500,
        [{ ml = 50; price = 9500 }, { ml = 100; price = 14500 }],
        ["Daytime", "Evening", "Office"],
        true, true,
      ),
      (
        "Coco Mademoiselle", "Chanel",
        "An Oriental floral with immediate freshness and a sensual, powdery depth.",
        "Oriental",
        ["Orange", "Bergamot"], ["Rose", "Jasmine", "Mimosa"], ["Patchouli", "Vanilla", "White Musk"],
        10000,
        [{ ml = 35; price = 10000 }, { ml = 50; price = 14000 }, { ml = 100; price = 20000 }],
        ["Evening", "Date Night", "Autumn"],
        false, false,
      ),
      // ── Dior ────────────────────────────────────────────────────────────────
      (
        "Miss Dior Blooming Bouquet", "Dior",
        "A playful, romantic fragrance bursting with peonies and white musks.",
        "Floral",
        ["Sicilian Mandarin", "Peony"], ["Peony", "Rose", "Apricot"], ["White Musk", "Patchouli"],
        7800,
        [{ ml = 50; price = 7800 }, { ml = 100; price = 12500 }],
        ["Daytime", "Spring", "Casual"],
        true, false,
      ),
      (
        "Sauvage Eau de Parfum", "Dior",
        "Raw, noble and rugged — Sauvage is an ode to open landscapes.",
        "Woody",
        ["Bergamot"], ["Sichuan Pepper", "Lavender", "Geranium"], ["Ambroxan", "Cedar", "Vetiver"],
        10500,
        [{ ml = 60; price = 10500 }, { ml = 100; price = 15000 }, { ml = 200; price = 22000 }],
        ["Daytime", "Evening", "All Seasons"],
        true, true,
      ),
      (
        "J'adore Infinissime", "Dior",
        "A luminous bouquet of floral gold with a modern, airy signature.",
        "Floral",
        ["Pear", "Magnolia"], ["Ylang-Ylang", "Rose", "Jasmine"], ["Musk", "Sandalwood"],
        9200,
        [{ ml = 50; price = 9200 }, { ml = 100; price = 13800 }],
        ["Evening", "Special Occasion", "Summer"],
        false, true,
      ),
      (
        "Dior Homme Intense", "Dior",
        "A deeply sensual masculine fragrance built around iris and leather.",
        "Oriental",
        ["Lemon", "Lavender"], ["Iris", "Ambrette"], ["Virginia Cedar", "Vetiver", "Amber"],
        11500,
        [{ ml = 50; price = 11500 }, { ml = 100; price = 17000 }],
        ["Evening", "Date Night", "Winter"],
        false, false,
      ),
      // ── Yves Saint Laurent ───────────────────────────────────────────────────
      (
        "Black Opium", "Yves Saint Laurent",
        "An addictive floral-coffee fragrance with a rock 'n' roll personality.",
        "Oriental",
        ["Pink Pepper", "Orange Blossom"], ["Coffee", "Jasmine", "Bitter Almond"], ["Vanilla", "Patchouli", "Cedarwood"],
        8800,
        [{ ml = 30; price = 8800 }, { ml = 50; price = 12500 }, { ml = 90; price = 17500 }],
        ["Evening", "Autumn", "Winter"],
        true, false,
      ),
      (
        "Libre Eau de Parfum", "Yves Saint Laurent",
        "A declaration of freedom — lavender and orange blossom entwined.",
        "Floral",
        ["Mandarin", "Lavender"], ["Orange Blossom", "Lavender Essence"], ["Vanilla, Musk", "Ambergris"],
        9600,
        [{ ml = 30; price = 9600 }, { ml = 50; price = 13000 }, { ml = 90; price = 18000 }],
        ["Daytime", "Evening", "All Seasons"],
        true, true,
      ),
      (
        "Mon Paris", "Yves Saint Laurent",
        "A whirlwind romance captured in a sparkling fruity-floral.",
        "Floral",
        ["Strawberry", "Pear", "Raspberry"], ["Peony", "Rose", "Datura"], ["White Musk", "Patchouli"],
        7500,
        [{ ml = 30; price = 7500 }, { ml = 50; price = 11000 }, { ml = 90; price = 15500 }],
        ["Daytime", "Spring", "Casual"],
        false, false,
      ),
      (
        "Y Eau de Parfum", "Yves Saint Laurent",
        "A bold masculine fragrance — fougère with apple, sage and cedar.",
        "Fresh",
        ["Apple", "Bergamot", "Ginger"], ["Sage", "Geranium", "Violet"], ["Fir Resin", "Suede", "Cedar"],
        9000,
        [{ ml = 60; price = 9000 }, { ml = 100; price = 13500 }],
        ["Office", "Daytime", "Spring"],
        false, true,
      ),
      // ── Tom Ford ─────────────────────────────────────────────────────────────
      (
        "Black Orchid", "Tom Ford",
        "A luxurious, dark and mysterious floral-oriental. Truly unique.",
        "Oriental",
        ["Black Truffle", "Ylang-Ylang", "Bergamot"], ["Black Orchid", "Jasmine", "Gardenia"], ["Dark Chocolate", "Patchouli", "Vetiver", "Sandalwood"],
        20000,
        [{ ml = 50; price = 20000 }, { ml = 100; price = 30000 }],
        ["Evening", "Special Occasion", "Winter"],
        true, false,
      ),
      (
        "Oud Wood", "Tom Ford",
        "Smooth, smoky oud paired with exotic spices and warm vanilla.",
        "Woody",
        ["Oud Wood", "Rosewood"], ["Cardamom", "Sandalwood", "Vetiver"], ["Amber", "Tonka Bean", "Vanilla"],
        22000,
        [{ ml = 50; price = 22000 }, { ml = 100; price = 32000 }],
        ["Evening", "Autumn", "Winter"],
        true, true,
      ),
      (
        "Neroli Portofino", "Tom Ford",
        "An Italian Riviera holiday — sparkling citrus and ocean breeze.",
        "Fresh",
        ["Neroli", "Bergamot", "Lemon", "Mandarin"], ["Rosewood", "Pitosporum"], ["Amber", "Musk", "Angelica"],
        18500,
        [{ ml = 50; price = 18500 }, { ml = 100; price = 27000 }],
        ["Daytime", "Summer", "Spring"],
        false, true,
      ),
      (
        "Tobacco Vanille", "Tom Ford",
        "A decadent, smoky tobacco accord enveloped in spiced vanilla.",
        "Oriental",
        ["Tobacco Leaf", "Spices"], ["Vanilla", "Cacao", "Dried Fruit"], ["Sandalwood", "Oakmoss", "Amber"],
        24000,
        [{ ml = 50; price = 24000 }, { ml = 100; price = 35000 }],
        ["Evening", "Winter", "Date Night"],
        true, false,
      ),
      // ── Jo Malone ────────────────────────────────────────────────────────────
      (
        "Peony & Blush Suede", "Jo Malone London",
        "The luscious peony against the sensuality of a blush suede accord.",
        "Floral",
        ["Red Apple"], ["Peony", "Jasmine", "Rose"], ["Suede", "Musk", "Blonde Wood"],
        14500,
        [{ ml = 30; price = 14500 }, { ml = 100; price = 25000 }],
        ["Daytime", "Spring", "Special Occasion"],
        true, false,
      ),
      (
        "Wood Sage & Sea Salt", "Jo Malone London",
        "A bracing coastal freshness — wind, salt spray and driftwood.",
        "Fresh",
        ["Ambrette Seeds", "Sea Salt"], ["Sage"], ["Driftwood", "Musk"],
        13000,
        [{ ml = 30; price = 13000 }, { ml = 100; price = 22000 }],
        ["Daytime", "Summer", "Casual"],
        false, true,
      ),
      (
        "Lime Basil & Mandarin", "Jo Malone London",
        "An unexpected pairing of spicy basil and aromatic white thyme with peppery lime.",
        "Fresh",
        ["Lime", "Mandarin"], ["Basil", "White Thyme"], ["Patchouli", "Musk", "Amber"],
        12500,
        [{ ml = 30; price = 12500 }, { ml = 100; price = 21000 }],
        ["Daytime", "Spring", "Summer"],
        false, false,
      ),
      (
        "Velvet Rose & Oud", "Jo Malone London",
        "An opulent blend of rich Bulgarian rose and a beautifully smoky oud.",
        "Woody",
        ["Rose Absolute"], ["Bulgarian Rose", "Oud"], ["Musk", "Guaiac Wood"],
        17000,
        [{ ml = 30; price = 17000 }, { ml = 100; price = 28500 }],
        ["Evening", "Winter", "Date Night"],
        true, true,
      ),
    ];

    var id = startId;
    for ((name, brand, description, scentFamily, topNotes, heartNotes, baseNotes, price, volumes, occasions, isFeatured, isNewArrival) in seed.vals()) {
      let product : Types.Product = {
        id;
        name;
        brand;
        description;
        scentFamily;
        topNotes;
        heartNotes;
        baseNotes;
        price;
        volumes;
        occasions;
        image = makeBlob("https://images.unsplash.com/photo-1541643600914-78b084683702?w=600");
        rating = 45; // default 4.5
        reviewCount = 0;
        isFeatured;
        isNewArrival;
      };
      products.add(id, product);
      id += 1;
    };
    id
  };
};
