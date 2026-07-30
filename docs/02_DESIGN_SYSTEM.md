# Farm2Freeze

# Design System

Version: 1.0

---

# Purpose

The Design System is the single source of truth for every UI component,
layout, spacing rule, typography decision and interaction.

Every screen must be built from this system.

Never create components outside this system.

---

# Design Principles

## 1. Reusable

Every component must be reusable.

Never build page-specific buttons.

Never duplicate cards.

Never create similar components with different names.

Bad

ProductCard2

ProductCardNew

Good

ProductCard

variant="featured"

---

## 2. Predictable

The same action must always look the same.

Primary Button

Always Green

Secondary Button

Always Neutral

Danger

Always Red

Success

Always Green Accent

---

## 3. Consistent

Spacing

Typography

Radius

Animation

Icon Size

Margins

Padding

Everything must remain consistent.

---

## 4. Accessible

Every component supports

Keyboard

Screen Reader

ARIA

Focus

Reduced Motion

---

## 5. Responsive

Every component must work on

Mobile

Tablet

Laptop

Desktop

---

# Atomic Design

The application follows Atomic Design.

Atoms

↓

Molecules

↓

Organisms

↓

Templates

↓

Pages

---

# Component Hierarchy

Foundation

↓

Typography

Button

Input

Checkbox

Radio

Switch

Avatar

Badge

Chip

Divider

Icon

Spinner

Skeleton

↓

Navigation

Navbar

MegaMenu

Sidebar

Breadcrumb

Tabs

Pagination

Footer

↓

Commerce

ProductCard

CategoryCard

BasketCard

RecipeCard

OrderCard

ReviewCard

CouponCard

FarmCard

↓

Forms

Search

Address

Coupon

OTP

Newsletter

Contact

↓

Feedback

Toast

Alert

Dialog

Drawer

Modal

Tooltip

Progress

↓

Dashboard

Table

Chart

StatsCard

Timeline

ActivityCard

EmptyState

---

# Design Rules

Every component must answer

What is its purpose?

Where should it be used?

Where should it NOT be used?

Which variants exist?

Which sizes exist?

How does it behave?

How does it animate?

How does it respond?

What are its accessibility requirements?

---

# Typography Component

Purpose

Display readable content.

Variants

Display

Heading

Subheading

Body

Caption

Label

Overline

Rules

Never manually set font size.

Always use typography tokens.

Bad

font-size:31px

Good

Typography.H2

---

# Button Component

Purpose

Trigger an action.

Never use buttons for navigation.

Use Links instead.

Variants

Primary

Secondary

Outline

Ghost

Danger

Success

Link

Sizes

XS

SM

MD

LG

XL

States

Default

Hover

Pressed

Focused

Loading

Disabled

Accessibility

Minimum height

44px

Visible focus ring

Keyboard support

ARIA labels

Rules

One Primary Button per section.

Never place two Primary buttons side by side.

---

# Icon Button

Purpose

Compact actions.

Examples

Wishlist

Search

Notifications

Profile

Sizes

32

40

48

Never smaller than 32px.

---

# Input

Variants

Text

Email

Phone

Password

Search

Textarea

Number

URL

States

Default

Focused

Typing

Error

Disabled

Success

Rules

Always include label.

Placeholder is not a label.

---

# Search Bar

Supports

Autocomplete

Suggestions

Recent Searches

Trending

Categories

Recipes

Blogs

Products

Behavior

Typing should never block UI.

Search results appear below input.

Keyboard navigation mandatory.

---

# Checkbox

Minimum size

20px

Supports

Checked

Unchecked

Indeterminate

Disabled

---

# Radio

Only one selection.

Grouped by fieldset.

---

# Switch

Only for immediate actions.

Never use Switch inside forms requiring submit.

---

# Badge

Purpose

Status.

Examples

Fresh

Organic

Limited

Trending

Sale

Best Seller

Rules

Never use more than two badges on a product.

---

# Chip

Purpose

Filtering.

Examples

Organic

Leafy

Seasonal

Low Calorie

Removable

Selectable

Filterable

---

# Avatar

Sizes

XS

SM

MD

LG

XL

Fallback

User initials.

---

# Divider

Horizontal

Vertical

With Text

Spacing

24px above

24px below

---

# Skeleton

Never show empty pages.

Every async section needs skeleton.

Types

Card

List

Table

Hero

Text

Avatar

Product

---

# Spinner

Only use

Small asynchronous actions.

Never use full page spinner.

Prefer Skeletons.

---

# Empty State

Every module needs one.

Structure

Illustration

↓

Title

↓

Description

↓

Primary CTA

Example

Wishlist

No favourites yet.

Explore Products

---

# Error State

Structure

Icon

↓

Title

↓

Description

↓

Retry Button

Never expose technical errors.

Bad

500 Internal Server Error

Good

Unable to load products.

Please try again.

---

# Tooltip

Delay

300ms

Placement

Top

Bottom

Left

Right

Should never hide important content.

---

# Modal

Sizes

Small

Medium

Large

Fullscreen

Rules

Maximum one modal open.

Background scroll disabled.

ESC closes modal.

---

# Drawer

Desktop

Right

Mobile

Bottom Sheet

Animation

Slide

200ms

---

# Toast

Success

Error

Info

Warning

Position

Top Right

Mobile

Bottom Center

Duration

4 seconds

---

# Alert

Persistent message.

Never auto dismiss.

---

# Progress

Linear

Circular

Stepper
