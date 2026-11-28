# Product Requirements Document (PRD)

# iPhone Marketplace — Nigeria

**Product Type:** Classified Marketplace  
**Market:** Nigeria  
**Platform:** Web / Mobile  
**Category:** Consumer Electronics — iPhones  
**Business Model:** Classified listings with potential premium seller features

## 1. Product Overview

A dedicated online marketplace for buying and selling Apple iPhones in Nigeria.

The platform takes inspiration from classified marketplaces like Jiji, but narrows its focus exclusively to iPhones. Instead of navigating through unrelated product categories, users can discover, compare, list, and purchase iPhones through a marketplace designed specifically around Apple's smartphone lineup.

The platform connects individual sellers, phone retailers, and buyers across Nigeria.

Its primary focus is to make buying and selling iPhones easier, more transparent, and more trustworthy.

## 2. Product Vision

Become a leading destination in Nigeria for discovering and trading iPhones.

The platform should provide a specialized marketplace where buyers can find the exact iPhone model, storage capacity, condition, and price they want, while sellers can reach an audience actively looking to purchase an iPhone.

## 3. Target Audience

### Buyers

- People looking to purchase new or used iPhones.
- Users upgrading from older iPhone models.
- Buyers comparing prices across different sellers.
- People looking for specific models, storage capacities, or conditions.

### Sellers

- Individual iPhone owners looking to sell their devices.
- Phone retailers and independent phone shops.
- Importers and wholesale phone dealers.
- Businesses specializing in used and refurbished iPhones.

## 4. Core Product Features

### 4.1 Marketplace

The marketplace is the primary experience of the application.

Users should be able to browse available iPhone listings without necessarily creating an account.

Features:

- Browse all available iPhones.
- Display listings in a responsive grid.
- Search by iPhone model, keyword, or seller.
- Filter listings by price, model, storage, condition, location, and other attributes.
- Sort by newest, lowest price, highest price, and relevance.
- View recently listed iPhones.
- Discover popular and trending models.
- View featured and promoted listings.

### 4.2 iPhone Listings

Every listing should contain structured information specific to iPhones.

**Required listing information:**

| Field             | Description                                           |
| ----------------- | ----------------------------------------------------- |
| Model             | iPhone 11, 12, 13, 14, 15, 16, 17, etc.               |
| Variant           | Pro, Pro Max, Plus, Mini, Air, or standard            |
| Storage           | 64GB, 128GB, 256GB, 512GB, 1TB, etc.                  |
| Condition         | New, UK used, fairly used, refurbished                |
| Price             | Asking price in Nigerian Naira                        |
| Location          | State and city                                        |
| Battery health    | Battery maximum capacity percentage, where applicable |
| Colour            | Device colour                                         |
| SIM configuration | Physical SIM, eSIM, or dual SIM                       |
| Description       | Additional information about the device               |
| Images            | Multiple real photos of the actual device             |

**Additional optional information:**

- Box availability.
- Accessories included.
- Warranty availability.
- Repair history.
- Face ID functionality.
- True Tone functionality.
- Parts and service history.
- Network lock status.
- Negotiable or fixed price.

Sellers should be able to upload multiple images and select a primary listing image.

### 4.3 Listing Details

Each listing should have a dedicated details page.

Information displayed:

- Image gallery with full-screen viewing.
- iPhone model and variant.
- Asking price.
- Condition and specifications.
- Battery health.
- Seller information.
- Seller verification status.
- Seller rating and reviews.
- Location.
- Listing creation date.
- Description.
- Similar listings.

**Buyer actions:**

- Contact seller through WhatsApp.
- Call seller, where available.
- Save listing to favourites.
- Share listing.
- Report suspicious listings.

### 4.4 User Authentication

Users should be able to register and manage their marketplace activities.

Authentication options:

- Email and password.
- Phone number verification.
- Google sign-in.

User account capabilities:

- Manage profile.
- Upload profile picture.
- Manage active listings.
- View saved listings.
- Edit or delete listings.
- View listing performance.
- Manage account settings.

Browsing should remain available to unauthenticated visitors. Authentication should be required for actions such as publishing listings, saving favourites, and submitting reviews.

### 4.5 Seller Dashboard

A dedicated dashboard for sellers to manage their listings.

Features:

- Overview of active listings.
- Total listing views.
- Total favourites.
- Active, pending, rejected, and sold listings.
- Create new listing.
- Edit existing listings.
- Mark listings as sold.
- Delete listings.
- Manage seller profile.

### 4.6 Listing Management

Listing statuses:

| Status   | Description                 |
| -------- | --------------------------- |
| Draft    | Listing not yet submitted   |
| Pending  | Awaiting moderation         |
| Active   | Visible in the marketplace  |
| Rejected | Failed moderation           |
| Sold     | Device has been sold        |
| Expired  | Listing has expired         |
| Archived | Listing is no longer active |

Listings should support expiration and renewal to keep marketplace inventory relevant.

### 4.7 Search and Filtering

Search is one of the most important features.

Users should be able to search using queries such as:

- iPhone 13 Pro Max.
- iPhone 14 128GB.
- iPhone 15 Pro fairly used.
- iPhone 12 under ₦300,000.

**Filters:**

- iPhone generation.
- Model variant.
- Minimum and maximum price.
- Storage capacity.
- Device condition.
- Battery health range.
- State.
- City.
- Seller type.
- SIM configuration.

**Sorting:**

- Recently listed.
- Price: low to high.
- Price: high to low.
- Most viewed.
- Most relevant.

### 4.8 Favourites

Users can save listings for later.

Features:

- Add and remove favourites.
- Dedicated saved listings page.
- Persist favourites across sessions.
- Notify users when a saved listing's price changes, where notifications are enabled.

### 4.9 Seller Profiles

Every seller should have a public profile.

Profile information:

- Display name or business name.
- Profile picture or business logo.
- Seller type (individual or business).
- Location.
- Account creation date.
- Verification status.
- Active listings.
- Seller rating.
- Customer reviews.

Seller profiles should help buyers assess who they are dealing with before making contact.

### 4.10 Reviews and Ratings

Buyers should be able to review sellers based on their marketplace experience.

Features:

- Five-star rating system.
- Written reviews.
- Review history.
- Seller response to reviews.

Reviews should be restricted to legitimate interactions to reduce fake ratings and manipulation.

### 4.11 Notifications

Users should receive notifications for relevant marketplace activity.

Examples:

- Listing approved or rejected.
- Listing expiring soon.
- New message or enquiry.
- Price changes on saved listings.
- New listings matching saved searches.

Notification channels:

- In-app notifications.
- Email.
- Push notifications, if supported by the platform.

## 5. Trust and Safety

Trust is a major differentiator for this marketplace.

The platform should introduce measures that help users identify legitimate sellers and avoid misleading listings.

### Seller Verification

- Phone number verification.
- Email verification.
- Optional identity verification.
- Business verification for retailers.

### Listing Moderation

- Review listings before publication, where necessary.
- Detect duplicate listings.
- Flag suspicious pricing.
- Allow users to report misleading listings.
- Moderate prohibited or inappropriate content.

### iPhone-Specific Transparency

Sellers should disclose important device information, including:

- Battery health.
- iCloud activation status.
- Network lock status.
- Repair history.
- Face ID functionality.
- Parts replacement history.
- Device condition.

The platform should clearly distinguish between seller-provided claims and independently verified information.

**Important:** A verified seller does not automatically mean that every device they list has been independently authenticated.

## 6. Communication

The initial marketplace should primarily facilitate direct communication between buyers and sellers rather than processing transactions itself.

Contact options:

- WhatsApp.
- Phone call.
- In-app messaging (future enhancement).

The platform should make it clear that buyers and sellers are responsible for agreeing on payment and delivery arrangements unless an integrated transaction service is introduced.

## 7. Location and Nigerian Market Support

The platform is exclusively focused on Nigeria.

Location structure:

- Country: Nigeria.
- States: All 36 states and the Federal Capital Territory.
- Cities and local areas.

Features:

- Browse listings by state.
- Browse listings by city.
- Filter by location.
- Display seller locations.
- Support nationwide listings.

### Currency

All listing prices should be displayed in Nigerian Naira (₦).

Price formatting should use Nigerian conventions, for example:

- ₦250,000
- ₦450,000
- ₦1,200,000

## 8. Administration Dashboard

Administrators should have access to a separate dashboard for managing the marketplace.

Features:

- Overview of marketplace activity.
- Manage users.
- Manage sellers.
- Review and moderate listings.
- Approve or reject listings.
- Manage reports and complaints.
- Suspend or ban accounts.
- Manage featured listings.
- Manage reviews.
- View platform analytics.
- Manage supported iPhone models and specifications.

## 9. Monetization

The initial platform can launch with free listings to build inventory and attract users.

Potential revenue streams:

1. **Featured Listings:** Sellers pay to promote listings and receive increased visibility.
2. **Listing Boosts:** Temporarily improve a listing's position in search results.
3. **Business Accounts:** Paid plans for retailers managing multiple listings.
4. **Advertising:** Relevant advertisements from phone accessory and repair businesses.
5. **Premium Seller Tools:** Additional analytics and listing management capabilities.

Monetization should not compromise the relevance or fairness of marketplace search results.

## 10. Non-Functional Requirements

### Performance

- Fast initial page loading.
- Optimized listing images.
- Lazy loading for listing galleries.
- Efficient search and filtering.
- Pagination or infinite scrolling.
- Responsive interactions.

### Security

- Secure authentication.
- Authorization for protected operations.
- Input validation.
- Rate limiting.
- Secure image uploads.
- Protection against spam and automated abuse.
- Safe handling of user information.

### Scalability

- Support increasing numbers of users and listings.
- Efficient database queries.
- Image storage independent of application servers.
- Search infrastructure capable of handling a growing inventory.

### Accessibility

- Responsive design.
- Keyboard navigation.
- Accessible form controls.
- Clear visual hierarchy.
- Appropriate contrast.

## 11. Suggested Application Structure

### Public

- Home
- Explore / Marketplace
- Search Results
- Listing Details
- Seller Profile
- Authentication
- About
- Contact
- Safety Guidelines

### User

- Account Overview
- My Listings
- Create Listing
- Edit Listing
- Favourites
- Notifications
- Profile Settings

### Administration

- Dashboard
- Users
- Sellers
- Listings
- Reports
- Reviews
- Featured Listings
- Platform Settings

## 12. MVP Scope

The first release should focus on the essential marketplace experience.

**Must Have:**

- User registration and authentication.
- Public marketplace browsing.
- iPhone-specific listing creation.
- Multiple listing images.
- Search and filtering.
- Listing details pages.
- Seller profiles.
- WhatsApp and phone contact.
- Favourites.
- Seller dashboard.
- Listing moderation.
- Basic administration dashboard.
- Nigerian location and currency support.

**Should Have:**

- Seller verification.
- Reviews and ratings.
- Listing reports.
- Featured listings.
- Listing analytics.
- Email notifications.

**Future Enhancements:**

- In-app messaging.
- Saved searches and alerts.
- Paid listing promotion.
- Business subscriptions.
- Integrated payments.
- Delivery and logistics integrations.
- Advanced fraud detection.
- Device verification partnerships.

## 13. Product Principles

The platform should be built around the following principles:

1. **iPhone-only:** Every marketplace feature should be designed around buying and selling iPhones.
2. **Trust first:** Transparency and seller accountability should be central to the experience.
3. **Simple discovery:** Buyers should find the exact device they want without unnecessary complexity.
4. **Seller-friendly:** Publishing and managing listings should be straightforward.
5. **Nigeria first:** Currency, locations, communication channels, and user expectations should reflect the Nigerian market.
6. **Mobile first:** The experience should work particularly well on smartphones.
7. **Scalable foundation:** The initial implementation should allow new marketplace capabilities without requiring a complete redesign.

## 14. Success Metrics

The platform should measure:

- Number of registered users.
- Number of active sellers.
- Number of active listings.
- Number of new listings per day.
- Listing views.
- Search-to-listing engagement.
- Seller contact clicks.
- Favourite-to-listing ratio.
- Listing conversion to sold status.
- Percentage of reported listings.
- Returning users.

The most important early indicators are active listings, buyer engagement, and successful connections between buyers and sellers.

## 15. Product Positioning

**Category:** iPhone Marketplace

**Market:** Nigeria

**Core Value Proposition:**

A dedicated marketplace for discovering, buying, and selling iPhones across Nigeria.

Unlike general classified platforms, the entire experience is optimized for iPhone trading, with detailed device specifications, condition information, seller profiles, and focused discovery tools.

**Product Direction:** Build the go-to destination for iPhone trading in Nigeria.
