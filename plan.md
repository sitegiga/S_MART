# S_MART - Project Development Plan

## Phase 1: Foundation & Backend Setup
### 1.1 Database Schema Design (Models)
- **User Model**: Admin/Customer details, authentication (email, password).
- **Category Model**: Name, description, image.
- **Product Model**: Name, description, price (PKR), stock quantity, category ID, images.
- **Order Model**: Customer details, items, total price, status, payment status.
- **Feedback Model**: Customer name, message, rating.

### 1.2 Backend API Development (Controllers & Routes)
- **Auth Module**: Login/Register for Admins and Customers.
- **Category Module**: CRUD operations (Admin only for Write).
- **Product Module**: CRUD operations (Admin only for Write, Public for Read).
- **Order Module**: Create order (Customer), View/Update status (Admin).
- **Feedback Module**: Post feedback (Customer), View feedback (Admin).

## Phase 2: Frontend Development (Views & Components)
### 2.1 Public & Customer Views
- **Home Page**: Featured categories and products.
- **Categories Page**: Filter products by category.
- **Product Details**: Detailed view of a single product with PKR pricing.
- **Cart System**: Local state management for adding/removing items.
- **Checkout Flow**: Shipping details, Payment selection, and Bill Calculation.

### 2.2 Admin Dashboard
- **Admin Login**: Secure access.
- **Management Panels**:
    - Category Management (Add/Edit/Remove).
    - Product Management (Insert/Delete/Update/View).
    - Order Tracking.
    - Feedback Monitoring.

## Phase 3: Integrated Features
### 3.1 Order Confirmation
- **Email Service**: Integration (e.g., Nodemailer) to send order confirmation emails.
### 3.2 Payment & Shipping
- Implementation of the shipping logic and payment gateway placeholder.

## Phase 4: Verification & Deployment
### 4.1 Testing
- Unit tests for Backend Controllers.
- Integration tests for API endpoints.
- UI/UX testing for the Frontend.
### 4.2 Final Polish
- Error handling, loading states, and responsive design for mobile/desktop.

## Timeline & Milestones
1. **Milestone 1**: Backend API for Products and Categories complete.
2. **Milestone 2**: Frontend Catalog and Product Search complete.
3. **Milestone 3**: Cart and Checkout logic finalized.
4. **Milestone 4**: Admin Dashboard and CRUD features operational.
5. **Milestone 5**: Email notifications and final system verification.
