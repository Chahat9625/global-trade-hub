import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Float "mo:core/Float";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Int "mo:core/Int";
import List "mo:core/List";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type ProductListing = {
    id : Nat;
    name : Text;
  };

  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    brand : Text;
    countryPrices : [(Text, Float, Text, Float)];
    specifications : Text;
  };

  type ImportRule = {
    category : Text;
    fromCountry : Text;
    toCountry : Text;
    dutyRate : Float;
    shippingCost : Float;
    tax : Float;
  };

  type MarketplaceListing = {
    id : Nat;
    seller : Principal;
    productId : Nat;
    price : Float;
    currency : Text;
    country : Text;
    category : Text;
    description : Text;
    createdAt : Time.Time;
  };

  type Review = {
    reviewer : Principal;
    listingId : Nat;
    rating : Float;
    comment : Text;
    createdAt : Time.Time;
  };

  type UserRole = {
    #buyer;
    #seller;
    #importer;
  };

  type UserProfile = {
    displayName : Text;
    country : Text;
    role : UserRole;
    favorites : [Nat];
  };

  module UserProfile {
    public func compare(p1 : UserProfile, p2 : UserProfile) : Order.Order {
      Text.compare(p1.displayName, p2.displayName);
    };

    public func compareByCountry(p1 : UserProfile, p2 : UserProfile) : Order.Order {
      Text.compare(p1.country, p2.country);
    };
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };

    public func compareByBrand(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.brand, p2.brand);
    };

    public func compareByCategory(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.category, p2.category);
    };
  };

  module MarketplaceListing {
    public func compare(l1 : MarketplaceListing, l2 : MarketplaceListing) : Order.Order {
      Float.compare(l1.price, l2.price);
    };

    public func compareByCountry(l1 : MarketplaceListing, l2 : MarketplaceListing) : Order.Order {
      Text.compare(l1.country, l2.country);
    };

    public func compareById(l1 : MarketplaceListing, l2 : MarketplaceListing) : Order.Order {
      Nat.compare(l1.id, l2.id);
    };
  };

  module Review {
    public func compare(r1 : Review, r2 : Review) : Order.Order {
      Int.compare(r1.createdAt, r2.createdAt);
    };
  };

  let productsRaw = Map.empty<Nat, Product>();
  let importRulesRaw = Map.empty<Text, ImportRule>();
  let marketplaceRaw = Map.empty<Nat, MarketplaceListing>();
  let reviewsRaw = Map.empty<Nat, Review>();
  let userProfilesRaw = Map.empty<Principal, UserProfile>();
  var nextId = 0;

  // Required profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfilesRaw.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfilesRaw.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfilesRaw.add(caller, profile);
  };

  // Admin-only: Add products to the catalog
  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    let id = nextId;
    nextId += 1;
    let newProduct : Product = {
      product with
      id;
    };
    productsRaw.add(id, newProduct);
  };

  // Public read access - no authorization needed
  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (productsRaw.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  // Public read access - no authorization needed
  public query ({ caller }) func searchProductsByName(name : Text) : async [Product] {
    productsRaw.values().toArray().filter(
      func(p) { p.name.toLower().contains(#text(name.toLower())) }
    );
  };

  // Public read access - no authorization needed
  public query ({ caller }) func getAllProducts() : async [Product] {
    productsRaw.values().toArray().sort();
  };

  // Admin-only: Add import calculation rules
  public shared ({ caller }) func addImportRule(rule : ImportRule) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add import rules");
    };
    let key = rule.category # rule.fromCountry # rule.toCountry;
    importRulesRaw.add(key, rule);
  };

  // User-only: Create marketplace listing (seller)
  public shared ({ caller }) func createListing(listing : MarketplaceListing) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create listings");
    };
    let id = nextId;
    nextId += 1;
    let newListing = {
      listing with
      id;
      seller = caller;
      createdAt = Time.now();
    };
    marketplaceRaw.add(id, newListing);
  };

  // User-only: Add review for a listing
  public shared ({ caller }) func addReview(listingId : Nat, rating : Float, comment : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add reviews");
    };
    switch (marketplaceRaw.get(listingId)) {
      case (null) { Runtime.trap("Listing not found") };
      case (?listing) {
        let id = nextId;
        nextId += 1;
        let newReview = {
          reviewer = caller;
          listingId;
          rating;
          comment;
          createdAt = Time.now();
        };
        reviewsRaw.add(id, newReview);
      };
    };
  };

  // User-only: Save user profile (legacy function, kept for compatibility)
  public shared ({ caller }) func saveUserProfile(displayName : Text, country : Text, role : UserRole) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    let newUserProfile = {
      displayName;
      country;
      role;
      favorites = [];
    };
    userProfilesRaw.add(caller, newUserProfile);
  };

  // User-only: Add product to favorites
  public shared ({ caller }) func addFavorite(productId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add favorites");
    };
    switch (userProfilesRaw.get(caller)) {
      case (null) { Runtime.trap("User profile not found") };
      case (?profile) {
        let favoritesList = List.empty<Nat>();
        favoritesList.addAll(profile.favorites.values());
        favoritesList.add(productId);
        let updatedProfile = {
          profile with
          favorites = favoritesList.toArray();
        };
        userProfilesRaw.add(caller, updatedProfile);
      };
    };
  };

  // Public read access - no authorization needed
  public query ({ caller }) func getListingReviews(listingId : Nat) : async [Review] {
    reviewsRaw.values().toArray().filter(
      func(r) { r.listingId == listingId }
    );
  };

  // Public read access - no authorization needed
  public query ({ caller }) func getListing(id : Nat) : async MarketplaceListing {
    switch (marketplaceRaw.get(id)) {
      case (null) { Runtime.trap("Listing not found") };
      case (?listing) { listing };
    };
  };

  // Public read access - no authorization needed
  public query ({ caller }) func getAllListings() : async [MarketplaceListing] {
    marketplaceRaw.values().toArray();
  };
};
