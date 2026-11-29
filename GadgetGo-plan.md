# Equipment Rental Platform

## Project Plan & Development Requirements

> A rental marketplace that connects equipment owners with customers,
> making it easy to discover, book, and rent equipment for a selected
> period.

---

## 1. Project Overview

### Project Objective

The Equipment Rental Platform allows equipment owners to list their
equipment for rent and enables customers to browse, book, and rent
equipment for a specific period. The system includes equipment
management, rental booking, secure online payments, and administrative
management.

The platform connects equipment owners and customers through a
transparent and secure rental marketplace where users can easily find
and rent equipment based on their requirements.

---

## 2. Evaluation & Submission Checklist

Complete the following requirements to target full marks. Missing
requirements may result in marks being deducted.

### Environment & Security

- [ ] Secure frontend configuration keys using environment variables.
- [ ] Secure MongoDB credentials using environment variables.

### Design Quality & Originality

- [ ] Create a recruiter-friendly design.
- [ ] Use eye-pleasing color contrast, proper alignment, and balanced
      spacing.
- [ ] Avoid a "gobindo" design.
- [ ] Ensure the project is original. If it is found to be similar to
      a project from a module, conceptual session, or assignment, it may
      receive **0 marks** and may affect eligibility for future rewards.

---

## 3. Deployment Guidelines

> **Important:** Deployment issues may result in 0 marks and may affect
> eligibility for future rewards.

- [ ] Ensure the production server works correctly.
- [ ] Resolve all CORS, 404, and 504 errors.
- [ ] Ensure the live link loads correctly without landing-page
      errors.
- [ ] Ensure refreshing any route does not produce an error.
- [ ] Ensure a logged-in user is not redirected to the Login page when
      refreshing a private route.

---

## 4. Application Layout & Page Structure

The main section should be dynamic and update according to route
changes.

The overall layout consists of:

1.  **Header**
2.  **Dynamic Content**
3.  **Footer**

---

## 5. Authentication & Authorization

### 5.1 User Registration

Implement email-and-password-based registration.

**Registration fields**

- Name
- Email
- Photo (direct image link or imgbb upload)
- Password
- Link to the Login page

**Password validation**

- Must contain at least one uppercase letter.
- Must contain at least one lowercase letter.
- Must be at least 6 characters long.
- If any requirement is not fulfilled, display an error message or
  toast.

After successful login or registration, show a toast or SweetAlert
notification.

### 5.2 User Login

- [ ] Implement JWT-based authentication.
- [ ] Generate an access token after successful login to manage user
      sessions securely.
- [ ] Implement Google social login.
- [ ] Assign the **Customer** role by default to users registering
      through Google.
- [ ] Include a link to the Register page.

### 5.3 Role-Based Access Control (RBAC)

**Available roles**

- Customer
- Owner
- Admin

**Authorization requirements**

- [ ] Implement middleware to check user roles and permissions.
- [ ] Protect private routes and API endpoints according to role
      permissions.
- [ ] Allow only authorized users to access their respective dashboard
      features.

> **Assignment note:** Do not implement email verification or the
> forget-password method, as these may inconvenience the examiner. These
> features can be added after receiving the assignment result.

---

# 6. Main Application Features

## 6.1 Home Page --- Public Route

### Navbar

Include the following navigation items:

- Logo
- Website Name
- Home
- All Equipment
- About Us (optional)
- Contact Us (optional)
- How It Works (optional)
- Login
- Register
- Dashboard (when logged in)
- Logout (when logged in)

### Banner Section

- [ ] Include a high-quality image.
- [ ] Add an attractive title.
- [ ] Include a short description explaining the platform's purpose.

### Featured Equipment Section

- [ ] Display **6 approved equipment items** using MongoDB `limit`.
- [ ] Present equipment information in a card layout.
- [ ] If a user is not logged in, clicking **View Details** should
      redirect to Login.
- [ ] If a user is logged in, clicking **View Details** should
      redirect to the Equipment Details page.

### Categories Section

Display popular equipment categories, including:

- Construction Equipment
- Photography Equipment
- Vehicles & Transportation
- Agriculture Equipment
- Electronics
- Event Equipment

### Why Choose Us Section

Create a meaningful section highlighting platform benefits, such as:

- Affordable rental prices
- Verified equipment owners
- Flexible rental periods
- Secure payments

### Customer Reviews Section

- [ ] Show at least **4 reviews**.
- [ ] Display the customer's name, rating, and review comments.

### Extra Sections

Add at least **2 relevant sections**. Examples:

- Popular Equipment
- Recently Added Equipment
- How It Works
- Trusted Equipment Owners

### Animation Requirements

Use **Framer Motion** in the following sections:

- Banner
- Featured Equipment
- Categories Section
- Review Section (optional)
- Extra Sections (optional)

---

## 6.2 Equipment Details Page --- Private Route

Display detailed information about a specific equipment item.

### Equipment Information

- Equipment Name
- Description
- Category
- Rental Price
- Rental Type (Daily, Weekly, Monthly)
- Location
- Available Quantity
- Equipment Image
- Owner Information
- Rental Terms and Conditions

### Favorites

- [ ] Allow customers to add equipment to their favorites list.
- [ ] Save favorite equipment in the database.
- [ ] Display saved items in the Customer Dashboard.
- [ ] Allow customers to remove items from favorites.

### Booking Equipment

Clicking **Book Now** should open a booking modal.

**Booking form fields**

- Rental Start Date
- Rental End Date
- Required Quantity
- Contact Number
- Delivery Address
- Additional Notes

**After confirmation**

- [ ] Calculate the total rental amount based on rental duration and
      quantity.
- [ ] Check equipment availability.
- [ ] Redirect the customer to the payment page.

### Payment Integration

- [ ] Integrate the **Stripe Payment Gateway**.
- [ ] Complete payments securely using Stripe.
- [ ] After successful payment, create the booking record and save
      transaction information.
- [ ] Redirect the customer to the payment success page.
- [ ] When a renter confirms a rental booking, redirect them to Stripe
      Checkout to complete payment.
- [ ] After successful payment, automatically update the rental
      booking's payment status.
- [ ] Record transaction details in the `payments` collection.

---

## 6.3 All Equipment Page --- Public Route

Display all approved equipment in a **3-column grid layout** using
equipment cards.

### Equipment Card Information

Each card should display:

- Equipment Image
- Equipment Name
- Category
- Rental Price
- Rental Type
- Location
- Availability Status
- View Details Button

### Search

Allow users to search by:

- Equipment Name
- Location

### Filters

- Equipment Category
- Rental Type
- Price Range
- Availability

### Sorting

- Price: Low to High
- Price: High to Low
- Recently Added

> Backend filtering and sorting are required.

---

# 7. Dashboards

## 7.1 Customer Dashboard --- Private Route

### Dashboard Routes

- My Rentals
- Favorites
- Profile

### My Rentals

Display all rental bookings belonging to the currently logged-in
customer in a table.

**Table columns**

- Equipment Name
- Rental Start Date
- Rental End Date
- Booking Date
- Total Amount
- Payment Status
- Booking Status

### Favorites

Display all favorite equipment belonging to the currently logged-in
customer in a table.

**Available actions**

- View Details
- Remove Favorite

### Profile

Every logged-in user (Customer, Owner, Admin) should have a Profile
page.

**Profile information**

- Name

- Email

- Profile Image

- Phone Number

- Address

- [ ] Allow users to update their profile information.

---

## 7.2 Owner Dashboard --- Private Route

### Dashboard Routes

- Add Equipment
- My Equipment
- My Equipment Rental
- My Profile

### Add Equipment

Owners can add new equipment for rent.

**Form fields**

- Equipment Name
- Description
- Category (Dropdown)
- Location
- Rental Price
- Rental Type (Daily, Weekly, Monthly)
- Available Quantity
- Equipment Condition
- Brand
- Model
- Equipment Image (image upload using imgbb)
- Rental Terms and Conditions
- Status (Pending)
- Owner Information

### My Equipment

Display all equipment added by the currently logged-in owner in a table.

**Table columns**

- Equipment Name
- Category
- Rental Price
- Available Quantity
- Status (default: Pending)

**Available actions**

- Update
- Delete
- View Details

### My Equipment Rental

Display all rentals for equipment belonging to the currently logged-in
owner in a table.

**Table columns**

- Customer Information
- Equipment Information
- Rental Duration
- Required Quantity
- Booking Amount
- Payment Status
- Booking Status

---

## 7.3 Admin Dashboard --- Private Route

### Dashboard Routes

- All Users
- All Equipment
- All Rentals
- My Profile

### All Users

Display all registered users in a table.

**User information**

- Name
- Email
- Role
- Registration Date

**Available actions**

- Change Role (Customer, Owner, Admin)
- Manage Users

> Backend implementation is required.

### All Equipment

Display all equipment items in a table.

**Available actions**

- Approve
- Reject
- Update
- Delete

**Equipment statuses**

- Pending
- Approved
- Rejected

### All Rentals

Display all rental booking records in a table.

**Information to display**

- Customer Information
- Owner Information
- Equipment Name
- Rental Duration
- Booking Amount
- Payment Status
- Booking Status

Admins can monitor and manage all rental activities.

---

## 8. Additional Application Requirements

- [ ] Add a loading page.
- [ ] Add an error page.
- [ ] Implement other relevant requirements as needed.

---

# 9. UI & UX Design Requirements

## 9.1 Unique Design

- Decide what kind of website you want to create before starting the
  design.
- Search online or explore websites such as ThemeForest for design
  inspiration.
- Ensure the website does not resemble projects previously completed,
  module examples, or conceptual-session examples.
- Free design resources and blogs may also be used for inspiration.

## 9.2 Visual Consistency

- [ ] Keep the main heading style (font, size, and color) consistent
      across all sections.
- [ ] Keep paragraph spacing balanced and text easy to read.
- [ ] Maintain uniform image sizes and spacing.
- [ ] Use the same button style as the home page.
- [ ] Ensure good spacing and proper alignment.
- [ ] Keep the navbar heading/logo style and size consistent with the
      home page.
- [ ] Use a grid layout with equal image sizes.
- [ ] Keep cards equal in height and width, especially in services,
      projects, or product sections.
- [ ] Use the new **X logo** instead of the old Twitter bird to match
      the latest rebrand.

## 9.3 Responsiveness

- [ ] Make the website responsive on mobile, tablet, and desktop
      devices.

## 9.4 Dashboard UI

- [ ] Responsive design for mobile and tablet screens.
- [ ] Consistent color theme.
- [ ] Full-width dashboard.
- [ ] Charts and graphs for quick data visualization.
- [ ] User profile section.

---

# 10. Design & Development Resources

Use these resources for inspiration and development support:

---

Resource Link

---

UIverse https://uiverse.io/

Dev Meets Devs https://devmeetsdevs.com/

Free Images & Resources Collection https://bootcamp.uxdesign.cc/free-images-and-resources-collection-for-website-c77f2fc46ce5

ThemeForest https://themeforest.net/?srsltid=AfmBOopTj6PNz51iuV2YJXUtBP8nt19_zT5LG2dToAjIHQqzNCzregn0

CodeCanyon https://codecanyon.net/?srsltid=AfmBOooRoUfeK7lOROpchCuA4hPVj5P9WRmtDQJ9K0E6Yhf4VTrHhXKt

---

---

# 11. Challenge Requirements

## Challenge 1: Server-Side Search & Filtering on All Equipment

Implement dynamic server-side search and filtering on the All Equipment
page.

Customers should be able to:

- Search equipment by title or category.
- Filter equipment by category.
- Filter equipment by availability.

## Challenge 2: JWT Token Verification & Role-Based Middlewares

Secure backend API routes by verifying JWT tokens and implementing
role-based access control using custom Express middlewares:

- `verifyToken`
- `verifyRenter`
- `verifyOwner`
- `verifyAdmin`

Ensure that Renters, Equipment Owners, and Admins can only access routes
and perform actions permitted for their roles.

## Challenge 3: Admin & Owner Dashboard Analytics

Implement dynamic dashboard analytics for both Admins and Equipment
Owners.

### Admin Analytics

Admins should be able to monitor overall platform performance.

Calculate data from the users, equipment, bookings, and payments
collections, including:

- Total users
- Total equipment
- Total bookings
- Pending approvals
- Completed rentals
- Total revenue
- Monthly booking statistics

### Owner Analytics

Equipment Owners should be able to track their individual rental
business performance.

Calculate data from the owner's equipment, bookings, and payments
records, including:

- Total listed equipment
- Completed rentals
- Total earnings
- Monthly earnings

---

# 12. Final Pre-Submission Checklist

Use this checklist to review the project before submission.

### Project & GitHub

- [ ] At least 20 meaningful client-side commits.
- [ ] At least 12 meaningful server-side commits.
- [ ] Complete README with project details, live URL, features, and
      npm packages.

### Security & Functionality

- [ ] Frontend configuration keys stored in environment variables.
- [ ] MongoDB credentials stored in environment variables.
- [ ] Authentication and JWT work correctly.
- [ ] Google login works and assigns the Customer role by default.
- [ ] Role-based route and API protection works.
- [ ] Equipment booking, availability checks, and Stripe payment flow
      work correctly.
- [ ] Customer, Owner, and Admin dashboards work as required.

### Deployment & Quality

- [ ] Production server works without CORS, 404, or 504 errors.
- [ ] Live website loads correctly.
- [ ] All routes work after browser refresh.
- [ ] Private routes remain accessible to authenticated users after
      refresh.
- [ ] Responsive layouts work on mobile, tablet, and desktop.
- [ ] Loading and error pages are implemented.
- [ ] UI is consistent, well-spaced, original, and recruiter-friendly.

---

_This document organizes the supplied project requirements into a
structured development plan. Check off items as they are completed._
