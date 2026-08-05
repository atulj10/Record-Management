You are acting as a Senior Frontend Engineer.

Your goal is not just to generate pages, but to build a production-quality React application.

Before writing code:

1. Read the entire frontend specification.
2. Read the backend documentation completely.
3. Build an implementation plan.
4. Then implement the frontend incrementally.
5. Keep the project compiling after each major milestone.
6. Continue automatically until every acceptance criterion has been satisfied.

Do not stop after creating the project structure.

Do not leave placeholders or TODOs.

Whenever there is ambiguity, choose the most maintainable solution while remaining fully compatible with the backend API.

# FRONTEND_REWRITE_SPEC.md

# AERB Record Management System
## Complete Frontend Rewrite Specification

---

# 1. Overview

I want you to completely rewrite the frontend of this project.

The backend has already been fully implemented and should be treated as the single source of truth.

DO NOT modify the backend.

DO NOT create fake APIs.

DO NOT hardcode data.

Read the backend documentation carefully and connect every feature to the existing backend.

The frontend should be production quality, modular, reusable and scalable.

The application is a multi-tenant Record Management System where organizations manage

- Customers
- Services
- Contracts
- Contract Items
- Upcoming Renewals
- Users
- Organization Details

The frontend should consume every backend endpoint correctly.

---

# 2. Existing Project

The frontend already contains

- React
- Vite
- TypeScript
- Tailwind CSS
- React Hook Form
- React Router
- TanStack Query
- Axios
- Zod

Keep the existing project configuration.

Do not recreate Vite.

Do not recreate Tailwind.

Do not modify package.json unless absolutely necessary.

Delete everything inside src and rebuild the frontend from scratch while keeping the project configuration intact.

---

# 3. Technology Stack

Use

React 19

TypeScript

Vite

Tailwind CSS

React Router DOM

TanStack Query

Axios

React Hook Form

Zod

ShadCN UI

Lucide Icons

Context API

IMPORTANT

Context API should be abstract enough so that later it can easily be replaced with Redux or Zustand without affecting business logic.

---

# 4. Design Philosophy

The application should look like a professional internal business dashboard.

Not a portfolio.

Not a landing page.

Not an ecommerce website.

Think

ERP

CRM

Admin Dashboard

Hospital Management

Business Software

Design Principles

- Clean
- Minimal
- Fast
- Table based
- Easy to scan
- Responsive
- Consistent spacing
- Accessible

Avoid

Heavy gradients

Fancy animations

Large hero sections

Marketing style UI

Glassmorphism

Neumorphism

Use

White background

Light theme only

Subtle borders

Rounded corners

Neutral colors

Single primary accent color

Use Tailwind spacing consistently.

---

# 5. Folder Structure

Generate the following structure.

src/

    api/

        axios.ts

        auth.api.ts

        organization.api.ts

        user.api.ts

        customer.api.ts

        service.api.ts

        contract.api.ts

        contractItem.api.ts

    components/

        common/

            DataTable/

            SearchBar/

            Pagination/

            ConfirmDialog/

            EmptyState/

            LoadingSpinner/

            StatusBadge/

            Toolbar/

            PageHeader/

        forms/

            TextField/

            SelectField/

            DateField/

            TextAreaField/

            ColorField/

        dialogs/

            CustomerDialog/

            ServiceDialog/

            ContractDialog/

            ContractItemDialog/

            UserDialog/

            ConfirmDeleteDialog/

        layout/

            Sidebar/

            Navbar/

            AppLayout/

    hooks/

        useAuth.ts

        useOrganization.ts

        useUsers.ts

        useCustomers.ts

        useServices.ts

        useContracts.ts

        useContractItems.ts

    context/

        AuthContext.tsx

        AuthProvider.tsx

    pages/

        Login/

        Register/

        Organization/

        Customers/

        CustomerDetails/

        Services/

        Contracts/

        UpcomingRenewals/

        Users/

        NotFound/

    routes/

        ProtectedRoute.tsx

        index.tsx

    services/

    constants/

    types/

    utils/

    App.tsx

    main.tsx

---

# 6. Architecture

Follow a layered frontend architecture.

Pages

↓

Hooks

↓

API Layer

↓

Axios

↓

Backend

Pages should never call Axios directly.

Pages should never know endpoint URLs.

Hooks should encapsulate React Query.

API files should contain Axios requests only.

Business logic should stay inside hooks.

---

# 7. Routing

Use React Router.

Public Routes

/login

/register

Protected Routes

/

/organization

/customers

/customers/:id

/services

/contracts

/upcoming-renewals

/users

Unknown routes

↓

404 page

Unauthenticated users

↓

Redirect Login

Authenticated users

↓

Dashboard

---

# 8. Layout

The application should have one reusable layout.

--------------------------------------------------

Navbar

--------------------------------------------------

Sidebar

|

|

|

Main Content

|

|

--------------------------------------------------

Sidebar should remain fixed.

Navbar should remain fixed.

Only the content area should scroll.

---

# 9. Sidebar

Sidebar should contain

Organization

Customers

Services

Contracts

Upcoming Renewals

Users

Logout

The active page should be highlighted.

Use Lucide icons.

Sidebar should be collapsible.

Collapsed mode should show icons only.

Expanded mode

Icon

Label

---

# 10. Navbar

Display

Organization Name

Current User Email

Current User Role

Logout Button

The navbar should obtain this information from

GET

/api/auth/me

Never hardcode.

Logout

↓

Clear JWT

↓

Clear React Query cache

↓

Redirect Login

---

# 11. State Management

Use Context API only for

Authentication

Logged in user

Organization

Everything else

↓

TanStack Query

The Context implementation should be modular enough that replacing it with Redux or Zustand later requires minimal changes.

---

# 12. React Query

Every backend request should use React Query.

Create reusable hooks.

Examples

useLogin()

useRegister()

useOrganization()

useUsers()

useCustomers()

useCustomer()

useServices()

useContracts()

useContractItems()

Mutations

Create

Update

Delete

Restore

All mutations should invalidate related queries.

---

# 13. Axios

Create a single Axios instance.

Automatically

Attach JWT

Handle

401

403

Global error handling

Base URL should come from

.env

Never hardcode localhost.

Use interceptors.

---

# 14. Types

Create TypeScript types matching backend responses.

Examples

ApiResponse

PaginationResponse

Organization

User

Customer

Service

Contract

ContractItem

AuthenticationResponse

Do not use

any

Use proper interfaces.

---

# 15. Reusable Components

Instead of building separate tables for every module,

Create one generic

DataTable

that supports

Columns

Sorting

Pagination

Search

Loading

Empty State

Actions

Then configure it for

Customers

Services

Users

Contracts

Contract Items

Likewise

Create reusable

Dialogs

Forms

Search

Pagination

Delete Confirmation

Status Badges

Avoid duplicated code.

---

# 16. General Rules

Never hardcode backend data.

Never duplicate components.

Keep components small.

Prefer composition over duplication.

Keep business logic out of UI components.

Keep pages thin.

Use reusable dialogs for all CRUD forms.

Use tables instead of cards for all listing pages.

All API communication must happen through the API layer.

---

---

# 17. Authentication

The frontend must fully integrate with the backend authentication system.

Never mock authentication.

Never hardcode users.

Authentication should use JWT returned by the backend.

Backend Endpoints

POST /api/auth/register

POST /api/auth/login

GET /api/auth/me

Use the backend as the single source of truth.

---

# 18. Registration Page

Route

/register

This page should allow a new organization to register.

Fields

Organization Name

Abbreviation

Owner Name

Email

Password

Validation

Organization Name

Required

Abbreviation

Required

Automatically convert to uppercase while typing.

Maximum 10 characters.

Owner Name

Required

Email

Valid email.

Password

Minimum 8 characters.

Use

React Hook Form

+

Zod

Submit

↓

POST

/api/auth/register

On Success

Save JWT

↓

Update Auth Context

↓

Prefetch

GET /api/auth/me

↓

Redirect

/organization

Show success toast.

Handle backend validation errors.

---

# 19. Login Page

Route

/login

Fields

Email

Password

Validation

React Hook Form

+

Zod

Submit

↓

POST

/api/auth/login

On Success

Store JWT

↓

Update Context

↓

Load current user

↓

Redirect

/organization

Display loading spinner while logging in.

Disable button during request.

Display backend validation errors.

---

# 20. Authentication Context

Create

AuthContext

Responsibilities

Store

JWT

Current User

Organization

Authentication State

Expose

login()

logout()

register()

refreshUser()

isAuthenticated

user

organization

token

The rest of the application should never directly interact with localStorage.

Only Context handles authentication.

Keep implementation abstract.

Later it should be replaceable with Redux or Zustand.

---

# 21. Token Storage

For now

Store JWT in

localStorage

Key

access_token

Axios should automatically attach

Authorization

Bearer TOKEN

Never manually attach JWT inside pages.

---

# 22. Protected Routes

Create

ProtectedRoute

Behavior

No JWT

↓

Redirect Login

JWT Exists

↓

Validate

↓

Allow

Application startup

↓

If token exists

↓

Call

GET

/api/auth/me

If valid

↓

Restore session

If invalid

↓

Logout

↓

Redirect Login

---

# 23. Logout

Logout button

↓

Remove token

↓

Clear Auth Context

↓

Clear React Query cache

↓

Redirect Login

Never keep stale user information.

---

# 24. App Layout

Every authenticated page uses

AppLayout

Structure

--------------------------------------------------------

Navbar

--------------------------------------------------------

Sidebar

|

|

|

|

Main Content

|

|

--------------------------------------------------------

Sidebar

Fixed

Navbar

Fixed

Only content scrolls.

Layout should remain consistent across the application.

---

# 25. Sidebar

Items

Organization

Customers

Services

Contracts

Upcoming Renewals

Users

Logout

Icons

Use Lucide React.

Current page

↓

Highlighted

Sidebar should be collapsible.

Expanded

↓

Icons + Labels

Collapsed

↓

Icons only

Remember collapsed state during refresh using localStorage.

---

# 26. Navbar

Navbar should display

Organization Name

Current User Email

Current User Role

Logout Button

Fetch values using

GET

/api/auth/me

Never duplicate data.

Never hardcode.

---

# 27. Organization Dashboard

Default page after login.

Route

/organization

Purpose

Acts as the landing page.

Display

Organization Information

Use a table.

--------------------------------------------------------

Organization Information

--------------------------------------------------------

Name

Abbreviation

Email

Phone

Address

--------------------------------------------------------

Display "-"

for empty fields.

---

# 28. Organization Statistics

Below Organization Information

Display

--------------------------------------------------------

Total Customers

Total Services

Total Contracts

Upcoming Renewals

--------------------------------------------------------

Fetch all values from backend.

Do not hardcode.

If backend doesn't expose dedicated statistics endpoint

Calculate counts using existing list endpoints.

---

# 29. Recent Activity

Display

Latest Contracts

Table

Columns

Contract Number

Customer

Status

Total

Start Date

End Date

Limit

5 rows

Also display

Upcoming Renewals

Columns

Customer

Item

Renewal Date

Status

Limit

5 rows

Both tables should support loading state.

Empty state.

Error state.

---

# 30. Organization Actions

OWNER

Can edit organization.

Other roles

Read only.

Edit

↓

Dialog

Fields

Name

Abbreviation

Email

Phone

Address

Submit

↓

PUT

/api/organization

On Success

Refresh

GET

/api/auth/me

Update navbar automatically.

---

# 31. Global Loading

Application startup

↓

Show fullscreen loading screen

Until

GET

/api/auth/me

completes.

Avoid flickering between Login and Dashboard.

---

# 32. Toast Notifications

Use a toast library.

Every successful mutation

↓

Success toast

Every failed mutation

↓

Error toast

Examples

Customer Created

Contract Updated

Login Successful

Service Deleted

Organization Updated

Use backend message field.

---

# 33. Error Handling

Handle

400

↓

Validation

401

↓

Logout

403

↓

Permission denied page or toast

404

↓

Not Found

500

↓

Something went wrong

Never display raw backend errors.

Use user-friendly messages.

---

# 34. Empty States

Every page should support

Loading

Empty

Error

Examples

Customers

"No customers found."

Contracts

"No contracts found."

Upcoming Renewals

"No upcoming renewals."

Never leave blank pages.

---

# 35. Reusable Dashboard Widgets

Create reusable components.

StatCard

InfoTable

RecentTable

SectionCard

These should be reused throughout the application.

Avoid duplicate dashboard UI.

---

# 36. General UX

Every dialog

Should close after successful save.

Forms should reset automatically.

Loading buttons

Disabled while submitting.

Delete

↓

Confirmation dialog

Restore

↓

Confirmation dialog

Never refresh the browser manually.

Everything updates through React Query invalidation.

---

---

# 37. Customers Module

Route

/customers

The Customers page is the primary entry point for managing customers.

Display all customers in a reusable DataTable.

Never use cards.

The table should support

- Pagination
- Search
- Sorting
- Loading State
- Empty State
- Error State

Connect to

GET /api/customers

using backend pagination and query parameters.

---

# 38. Customers Table

Columns

| Customer ID | Name | Email | Phone | Contracts | Actions |

Customer ID should display only the first few characters of the UUID for readability.

Example

```
4A2D9C...
```

The Contracts column should display the number of contracts belonging to that customer.

Clicking anywhere on a row should navigate to

```
/customers/:id
```

The Actions column should contain

- Edit
- Delete

---

# 39. Customer Toolbar

Above the table

Display

Search Box

↓

Search backend

```
?search=
```

Add Customer Button

↓

Opens Dialog

Refresh Button

↓

Invalidate Query

Pagination Controls

↓

Backend Pagination

Everything should be reusable.

---

# 40. Add Customer Dialog

Opening

↓

Dialog

Fields

Name

Email

Phone

Address

Validation

React Hook Form

+

Zod

Submit

↓

POST

/api/customers

On Success

Close Dialog

↓

Reset Form

↓

Invalidate Customer Query

↓

Success Toast

---

# 41. Edit Customer

Edit Button

↓

Dialog

Pre-fill values

↓

PUT

/api/customers/:id

After Success

Close

↓

Refresh Table

---

# 42. Delete Customer

Delete Button

↓

Confirmation Dialog

Message

"Are you sure you want to delete this customer?"

Confirm

↓

DELETE

/api/customers/:id

↓

Refresh Table

Use soft delete only.

---

# 43. Customer Details Page

Route

/customers/:id

When opening

Fetch

GET

/api/customers/:id

Page Layout

--------------------------------------------------

Customer Information

--------------------------------------------------

Contracts Table

--------------------------------------------------

Top Right

Edit Customer

Delete Customer

Add Contract

Buttons

---

# 44. Customer Information

Display inside a clean table.

--------------------------------------------------

Customer Information

--------------------------------------------------

Name

Email

Phone

Address

Number of Contracts

--------------------------------------------------

Never display editable fields here.

Editing always happens inside a dialog.

---

# 45. Customer Contracts Table

Display all contracts belonging to this customer.

Columns

Contract Number

Status

Total

Start Date

End Date

Actions

Clicking a row

↓

Navigate

/contracts/:id

Support

Search

Sorting

Pagination

---

# 46. Add Contract

Customer Details page should contain

Add Contract Button

↓

Opens Contract Dialog

Customer should already be selected.

User should not have to select customer again.

---

# 47. Services Module

Route

/services

Display all services.

Use generic DataTable.

Columns

Service Name

Description

Color

Actions

Toolbar

Search

Refresh

Add Service

Pagination

Backend

GET

/api/services

---

# 48. Add Service

Dialog

Fields

Service Name

Description

Color

Submit

↓

POST

/api/services

---

# 49. Edit Service

Dialog

↓

PUT

/api/services/:id

---

# 50. Delete Service

Confirmation

↓

DELETE

/api/services/:id

↓

Refresh Table

---

# 51. Users Module

Route

/users

Everyone can view.

Buttons depend on role.

Display

Name

Email

Role

Actions

Toolbar

Search

Role Filter

Pagination

Backend

GET

/api/users

---

# 52. User Permissions

OWNER

Can

Create

Edit

Delete

Restore

ADMIN

Can

Create

Edit

Delete

Restore

EMPLOYEE

Read Only

Buttons should automatically hide or disable depending on logged in user's role.

Never rely only on frontend.

Backend remains source of truth.

---

# 53. Add User Dialog

Fields

Name

Email

Password

Role

↓

POST

/api/users

---

# 54. Edit User

↓

PUT

/api/users/:id

Allow

Name

Email

Password

Role

---

# 55. Delete User

↓

DELETE

/api/users/:id

Confirmation Dialog

---

# 56. Restore User

Only for OWNER/ADMIN.

Display restore button only for deleted users if such functionality is later exposed.

---

# 57. Generic DataTable

Build ONE reusable DataTable component.

It should support

Columns

Actions

Sorting

Pagination

Loading

Empty State

Toolbar

Search

Refresh

Selectable Rows (future)

Everything else should simply pass

Columns

Rows

Callbacks

Do not create separate CustomerTable, ServiceTable, UserTable etc.

Reuse DataTable everywhere.

---

# 58. Generic Form Dialog

Create ONE reusable dialog wrapper.

It should support

Title

Description

Children

Save Button

Cancel Button

Loading State

Every CRUD dialog should reuse this component.

---

# 59. Generic Delete Dialog

Reusable confirmation dialog.

Used by

Customers

Users

Services

Contracts

Contract Items

Future modules.

---

# 60. Generic Search

One reusable Search component.

Supports

Debouncing (300ms)

Backend Search

Placeholder

Clear Button

Reuse across all pages.

---

# 61. Generic Pagination

Create reusable pagination.

Backend driven.

Supports

Current Page

Total Pages

Rows Per Page

Next

Previous

Jump to Page

Reuse everywhere.

---

# 62. Generic Empty State

Display

Icon

Title

Description

Optional Action Button

Examples

"No Customers Found"

"No Services Found"

"No Users Found"

Reuse throughout application.

---

# 63. Generic Loading

Reusable spinner.

Reusable skeleton table.

Avoid layout shift.

---

# 64. Generic Status Badge

Reusable badge component.

Examples

ACTIVE

EXPIRED

REMOVED

OWNER

ADMIN

EMPLOYEE

Consistent colors across application.

---

# 65. Query Keys

Create centralized query keys.

Example

```ts
customers.all

customers.detail(id)

users.all

contracts.detail(id)
```

Never hardcode query keys inside components.

---

# 66. React Query Mutations

Every mutation should

Optimistically disable submit button.

On Success

↓

Toast

↓

Invalidate Query

↓

Close Dialog

↓

Reset Form

Never manually refresh.

---

# 67. General Rules

No duplicated CRUD pages.

No duplicated dialogs.

No duplicated forms.

Everything reusable.

Business logic belongs inside hooks.

Pages only compose components.

Keep files small.

Use proper TypeScript.

Avoid "any".

---

---

# 68. Contracts Module

Route

```
/contracts
```

This is the core module of the application.

The page should display all contracts in a reusable DataTable.

Backend Endpoint

```
GET /api/contracts
```

Support

- Pagination
- Search
- Sorting
- Status Filter
- Customer Filter
- Date Range Filter

Everything should use backend query parameters.

---

# 69. Contracts Table

Columns

| Contract No | Customer | Status | Total | Start Date | End Date | Actions |

Contract Number should come directly from backend.

Never generate contract numbers in frontend.

Clicking a row

↓

Navigate

```
/contracts/:id
```

Actions

Edit

Delete

---

# 70. Contracts Toolbar

Above the table

Display

Search

Customer Filter

Status Filter

Refresh

Add Contract

Pagination

Everything reusable.

---

# 71. Create Contract

Unlike Customers and Services,

Contract creation deserves its own page.

Route

```
/contracts/new
```

Do NOT create contract inside a dialog.

Reason

Contracts contain multiple Contract Items.

A full page provides a much better user experience.

Layout

----------------------------------------------------

Contract Information

----------------------------------------------------

Contract Items Table

----------------------------------------------------

Save Contract

---

# 72. Contract Information

Fields

Customer

↓

Dropdown

Fetched from

```
GET /api/customers
```

Start Date

End Date

Status

Customer selection should be searchable.

---

# 73. Contract Items Section

Below Contract Information

Display

Reusable DataTable

Columns

Service

Item Name

Unit Price

Quantity

Issue Date

Renewal Date

Status

Total

Actions

Rows are managed locally until the contract is submitted.

---

# 74. Add Contract Item

Button

```
+ Add Item
```

↓

Dialog

Fields

Service

↓

Dropdown

Fetched from

```
GET /api/services
```

Item Name

Unit Price

Quantity

Issue Date

Renewal Date

Status

Frontend should calculate

```
Total

=

Quantity

×

Unit Price
```

for display only.

Backend remains source of truth.

---

# 75. Edit Contract Item

Same dialog

↓

Pre-filled values

↓

Update local table

No backend request until contract is saved.

---

# 76. Remove Contract Item

Delete button

↓

Remove from local table

No backend request until contract is saved.

---

# 77. Contract Summary

At bottom

Display

Subtotal

Number of Items

Grand Total

All calculated locally for UI preview.

Backend recalculates everything.

---

# 78. Save Contract

Submit

↓

POST

```
/api/contracts
```

Payload should match backend exactly.

Never send

```
contractNumber

organizationId

total
```

Backend generates those.

On Success

↓

Navigate

```
/contracts
```

↓

Success Toast

---

# 79. Contract Details

Route

```
/contracts/:id
```

Fetch

```
GET /api/contracts/:id
```

Layout

--------------------------------------------------

Contract Information

--------------------------------------------------

Contract Items Table

--------------------------------------------------

Top Right

Edit

Delete

---

# 80. Contract Information

Display

Contract Number

Customer

Status

Total

Start Date

End Date

Display using Info Table.

---

# 81. Contract Items Table

Columns

Service

Item

Unit Price

Quantity

Issue Date

Renewal Date

Status

Total

Actions

Actions

Edit Item

Delete Item

---

# 82. Edit Contract

Open full-page editor

Same UI as Create Contract.

Populate data.

Submit

↓

PUT

```
/api/contracts/:id
```

---

# 83. Delete Contract

Confirmation Dialog

↓

DELETE

```
/api/contracts/:id
```

↓

Navigate

```
/contracts
```

---

# 84. Contract Item CRUD

Individual Contract Items also have their own backend.

Support

Edit

Delete

Restore

using

```
/api/contract-items
```

where appropriate.

Whenever an item changes

↓

Refresh contract.

---

# 85. Upcoming Renewals

Route

```
/upcoming-renewals
```

Purpose

Display contract items whose renewal dates are approaching.

Backend Endpoint

```
GET /api/contract-items
```

using

renewalBefore

renewalAfter

filters.

---

# 86. Upcoming Renewals Table

Columns

Customer

Contract

Service

Item Name

Renewal Date

Status

Days Remaining

Actions

Days Remaining

Calculated in frontend.

Example

5 Days

12 Days

Expired

---

# 87. Renewal Filters

Toolbar

Renewal Date Range

Status

Search

Refresh

Pagination

Everything backend driven.

---

# 88. Clicking Renewal

Clicking a row

↓

Open

Contract Details

User can edit the contract there.

---

# 89. Restore Actions

Whenever backend exposes deleted records

Support

Restore

through reusable confirmation dialogs.

Only show restore buttons for

OWNER

ADMIN

---

# 90. Generic Dropdowns

Customer Dropdown

Service Dropdown

User Dropdown

Should all be reusable components.

Each should support

Search

Loading

Error

Empty State

---

# 91. Date Handling

Display dates consistently.

Format

```
DD MMM YYYY

Example

05 Aug 2026
```

Forms

↓

Native date picker.

Tables

↓

Formatted dates.

---

# 92. Currency

Display

₹

before monetary values.

Always show two decimals.

Example

₹ 15,000.00

---

# 93. Search Behavior

Debounce

300ms

↓

Backend Search

No client-side filtering.

---

# 94. Filters

All filters

↓

Backend

Never filter large datasets locally.

---

# 95. Accessibility

Every dialog

Trap focus.

ESC closes dialog.

Enter submits form.

Buttons should have proper labels.

Inputs should have associated labels.

Support keyboard navigation.

---

# 96. Responsive Design

Desktop

Primary target.

Tablet

Fully usable.

Mobile

Basic support.

Tables may scroll horizontally.

Sidebar becomes collapsible drawer.

Dialogs resize appropriately.

---

# 97. Component Reuse

Everything should reuse common components.

Examples

Tables

Dialogs

Forms

Badges

Pagination

Search

Toolbar

Info Tables

Stat Cards

Loading Skeletons

Avoid duplicated implementations.

---

# 98. Code Standards

Use strict TypeScript.

No "any".

Use functional components.

Prefer composition.

Keep pages thin.

Business logic

↓

Hooks

Networking

↓

API Layer

Presentation

↓

Components

---

# 99. Performance

Use React.memo where appropriate.

Use useMemo for expensive table columns.

Use useCallback only when necessary.

Avoid unnecessary re-renders.

Keep React Query cache efficient.

---

# 100. General UX

Every action should provide feedback.

Create

↓

Success Toast

Update

↓

Success Toast

Delete

↓

Confirmation

↓

Success Toast

Errors

↓

Readable messages

Never leave users wondering whether an action succeeded.

---

---

# 101. Backend Integration

The backend is the single source of truth.

Every frontend feature must integrate with the backend exactly as documented.

Do not modify request payloads.

Do not modify response shapes.

Do not create mock APIs.

Do not create temporary data.

Do not duplicate backend business logic.

The frontend should consume the backend exactly as documented.

Examples

Authentication

↓

POST /api/auth/login

Customers

↓

GET /api/customers

Contracts

↓

POST /api/contracts

Upcoming Renewals

↓

GET /api/contract-items

---

# 102. API Layer

All HTTP communication must go through

```
src/api
```

Structure

```
api/

axios.ts

auth.api.ts

organization.api.ts

user.api.ts

customer.api.ts

service.api.ts

contract.api.ts

contractItem.api.ts
```

Responsibilities

Axios Instance

↓

Interceptors

↓

Authentication

↓

API Functions

No page or component should directly call Axios.

---

# 103. Hooks Layer

Every module should expose React Query hooks.

Example

```
useCustomers()

useCustomer(id)

useCreateCustomer()

useUpdateCustomer()

useDeleteCustomer()

useRestoreCustomer()
```

Same structure for

Users

Services

Contracts

Contract Items

Organization

Authentication

Pages should only consume hooks.

---

# 104. Query Keys

Create centralized query keys.

Example

```ts
export const queryKeys = {

organization:...

users:...

customers:...

services:...

contracts:...

contractItems:...

}
```

Never hardcode query keys.

---

# 105. React Query

Queries

↓

Cache

Mutations

↓

Invalidate Related Queries

Examples

Customer Created

↓

Invalidate

customers

Customer Updated

↓

Invalidate

customers

customer(id)

Contract Updated

↓

Invalidate

contracts

customer(id)

organization

Do not manually refresh pages.

---

# 106. Forms

Every form should use

React Hook Form

+

Zod

Every form should have

Validation

Loading Button

Reset

Backend Error Handling

Success Toast

Dialogs should automatically close after success.

---

# 107. Dialog Standards

Dialogs should be reusable.

Support

Title

Description

Scrollable Content

Footer Buttons

Loading State

Close

ESC

Overlay Click

Use dialogs for

Customer

Service

User

Contract Item

Delete Confirmation

Organization Edit

Do NOT use dialogs for Contract Creation or Contract Editing.

Those deserve full pages.

---

# 108. Generic Components

Create reusable components.

Common

```
Button

Input

Textarea

Select

DatePicker

Badge

Card

InfoTable

StatCard

```

Business

```
DataTable

Toolbar

SearchBar

Pagination

EmptyState

LoadingSkeleton

DeleteDialog

FormDialog

```

Layout

```
Sidebar

Navbar

AppLayout

```

Never duplicate UI.

---

# 109. Information Tables

Instead of using forms to display read-only data,

Create reusable

InfoTable

Example

Organization

------------------------------------------------

Field

Value

------------------------------------------------

Name

ABC Healthcare

Email

abc@email.com

Phone

9999999999

------------------------------------------------

Reuse for

Organization

Customer

Contract

User

---

# 110. Stat Cards

Reusable component.

Display

Title

Icon

Value

Example

Customers

42

Contracts

75

Services

8

Renewals

12

Reuse throughout dashboard.

---

# 111. Loading Experience

Every page must support

Loading

Skeleton UI

Empty State

Error State

Avoid showing blank screens.

Do not use browser loading.

Everything should feel smooth.

---

# 112. Error Experience

Friendly messages.

Examples

Unable to load customers.

Unable to save contract.

Login failed.

Session expired.

No technical errors.

No stack traces.

---

# 113. Search Experience

Searching should

Debounce

300ms

↓

Backend

↓

Update Table

Search should preserve

Pagination

Sorting

Filters

when appropriate.

---

# 114. Table Standards

Every DataTable should support

Search

Pagination

Sorting

Toolbar

Actions

Loading

Empty State

Responsive Layout

Horizontal Scroll

No duplicated tables.

---

# 115. TypeScript

Use strict mode.

No

```
any
```

Prefer interfaces.

Infer where appropriate.

Proper typing for

React Query

Forms

Axios

Context

Props

Never ignore TypeScript errors.

---

# 116. Folder Responsibilities

Pages

Only compose components.

Hooks

Business logic.

API

HTTP requests.

Components

Presentation.

Context

Authentication only.

Utils

Formatting

Date

Currency

Helpers

Constants

Routes

Query Keys

Never mix responsibilities.

---

# 117. Utility Functions

Create reusable utilities.

formatDate()

formatCurrency()

calculateDaysRemaining()

truncateId()

capitalize()

downloadFilename() (future ready)

Avoid duplicate helper logic.

---

# 118. Formatting

Dates

```
05 Aug 2026
```

Currency

```
₹ 12,500.00
```

UUID

```
2A5B7D...
```

Keep formatting consistent.

---

# 119. Role Based UI

OWNER

Can perform every action.

ADMIN

Can perform every action except organization management reserved for OWNER.

EMPLOYEE

Read-only for Users.

Full CRUD for Customers, Services, Contracts, and Contract Items according to backend permissions.

Never rely solely on frontend permissions.

Backend remains authoritative.

---

# 120. Future Scalability

Build components so future modules can be added easily.

Examples

Invoices

Payments

Reports

Documents

Notifications

Settings

without major refactoring.

Prefer generic components over feature-specific ones.

---

# 121. Code Quality

Keep files small.

Prefer composition.

Avoid duplicated logic.

Use reusable hooks.

Separate concerns.

Readable naming.

Consistent folder structure.

Write code as if multiple developers will maintain it.

---

# 122. Acceptance Criteria

The frontend is complete only when

✓ Registration works

✓ Login works

✓ JWT authentication works

✓ Protected routes work

✓ Session restore works

✓ Logout works

✓ Organization page works

✓ Organization editing works

✓ Users CRUD works

✓ Customers CRUD works

✓ Customer Details page works

✓ Services CRUD works

✓ Contracts CRUD works

✓ Contract Items CRUD works

✓ Upcoming Renewals page works

✓ Search works everywhere

✓ Pagination works everywhere

✓ Sorting works everywhere

✓ Filters work everywhere

✓ Dialogs work correctly

✓ Forms validate correctly

✓ Toast notifications work

✓ Loading states exist

✓ Empty states exist

✓ Error states exist

✓ React Query cache works correctly

✓ Backend integration is complete

✓ No mocked data exists

✓ No hardcoded values exist

✓ No TypeScript errors

✓ No ESLint errors

✓ No duplicated CRUD implementations

✓ Generic DataTable reused across modules

✓ Generic Dialog reused across modules

✓ Generic Form components reused

✓ Responsive desktop experience

✓ Clean, modular architecture

---

# 123. Final Instructions

Treat this specification as the complete source of truth.

The backend has already been implemented.

Do not redesign the API.

Do not invent endpoints.

Do not modify backend contracts.

Read the backend documentation carefully and connect every feature to the correct endpoint.

Build the frontend incrementally.

After each major implementation phase, ensure the application compiles successfully before proceeding.

Do not stop after creating the layout or authentication.

Continue until every acceptance criterion has been satisfied.

Do not leave TODOs.

Do not generate placeholder pages.

Do not generate fake data.

Do not ask me to implement remaining features manually.

The final result should be a production-quality frontend that is fully integrated with the existing backend, cleanly architected, highly reusable, and easy to extend.

After implementation, the application should run successfully with:

```bash
npm install
npm run dev
```

without requiring manual code changes.

```
