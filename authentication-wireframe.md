# User Authentication Wireframe
## Registration and Login Flow for Pharmacy API Platform

**Document Version:** 1.0  
**Created:** January 2025  
**Author:** Manus AI  
**Project:** Divalaser Software Solution - Pharmacy API Coordination Platform

---

## Executive Summary

This document presents a comprehensive wireframe design for the user authentication system of the Pharmacy API Coordination Platform. The design encompasses three primary user flows: registration, login, and password recovery. The authentication system is designed to provide secure access control while maintaining an intuitive user experience consistent with modern healthcare software standards.

---

## Authentication Flow Overview

The authentication system consists of three interconnected flows that work together to provide complete user account management capabilities. The **Registration Flow** allows new users to create accounts with username and password credentials. The **Login Flow** authenticates existing users and grants access to the pharmacy dashboard. The **Password Recovery Flow** enables users to regain access when they forget their credentials through a secure reset process.

### User Journey Map

The typical user journey begins at the login screen, which serves as the primary entry point to the application. From this central hub, users can navigate to either the registration page if they are new users, or to the password recovery flow if they have forgotten their credentials. Each path is designed to minimize friction while maintaining security best practices.

---

## Screen Wireframes

### 1. Login Screen

The login screen serves as the main authentication gateway and features a clean, centered design that emphasizes usability and brand identity.

#### Layout Structure

The screen is divided into three primary sections arranged vertically. At the top, a **header section** displays the Divalaser Software Solution branding with the company logo centered above the application title "Pharmacy API Coordination Platform" and the tagline "Streamlining healthcare services through unified API management." This header uses the established sky blue gradient background to maintain visual consistency with the rest of the application.

The **central authentication card** contains the login form elements within a white rounded container with subtle shadow effects. The card begins with a lock icon in a light blue circle, followed by the heading "Welcome Back" in large bold text. Below this, instructional text reads "Sign in to access your pharmacy dashboard."

#### Form Elements

The login form consists of two primary input fields. The **Username field** is labeled "Username" with a user icon prefix and placeholder text "Enter your username." The **Password field** is labeled "Password" with a lock icon prefix, placeholder text "Enter your password," and an eye icon suffix that toggles password visibility when clicked.

Below the password field, a **"Forgot Password?"** link appears in blue text aligned to the right, providing immediate access to the password recovery flow. The primary action button labeled **"Sign In"** uses the darker blue color scheme (blue-700) with white text and spans the full width of the form.

#### Secondary Actions

At the bottom of the card, a horizontal divider separates the primary login form from the registration call-to-action. Text reading "Don't have an account?" appears in gray, followed by a **"Register Now"** link in blue that navigates users to the registration screen.

### 2. Registration Screen

The registration screen enables new users to create accounts and follows a similar visual structure to the login screen for consistency.

#### Layout Structure

The header section remains identical to the login screen, maintaining brand continuity. The central card displays a user-plus icon in a light blue circle, followed by the heading "Create Account" and instructional text "Register to access the pharmacy platform."

#### Form Elements

The registration form includes four required input fields arranged vertically with consistent spacing. The **Full Name field** uses a user icon prefix with placeholder "Enter your full name." The **Email field** uses an envelope icon with placeholder "Enter your email address." The **Username field** uses a user icon with placeholder "Choose a username" and helper text below stating "Username must be 3-20 characters, letters and numbers only."

The **Password field** includes a lock icon prefix and placeholder "Create a password." Below this field, a **password strength indicator** displays as a horizontal bar that changes color from red (weak) to yellow (medium) to green (strong) based on password complexity. Helper text states "Password must be at least 8 characters with uppercase, lowercase, and numbers."

A **Confirm Password field** follows with a lock icon and placeholder "Confirm your password," ensuring users correctly enter their intended password.

#### Terms and Conditions

A checkbox appears with the label "I agree to the Terms of Service and Privacy Policy," where the linked terms are clickable blue text. This checkbox must be checked before the registration button becomes enabled.

The **"Create Account"** button uses the primary blue color scheme and spans the full width of the form. Below the form, text reads "Already have an account?" followed by a **"Sign In"** link that returns users to the login screen.

### 3. Forgot Password Screen

The password recovery screen provides a secure method for users to reset forgotten credentials through email verification.

#### Layout Structure

The header section maintains consistency with previous screens. The central card displays a key icon in a light blue circle, followed by the heading "Forgot Password?" and instructional text "Enter your email address and we'll send you instructions to reset your password."

#### Form Elements

A single **Email field** appears with an envelope icon prefix and placeholder "Enter your registered email address." Helper text below states "We'll send a password reset link to this email."

The **"Send Reset Link"** button uses the primary blue color scheme and spans the full width. Below this, a **"Back to Login"** link in blue allows users to return to the login screen if they remember their credentials.

#### Success State

After submitting the form, the screen transitions to a success state. The key icon is replaced with a mail icon, the heading changes to "Check Your Email," and the body text explains "We've sent password reset instructions to your email address. Please check your inbox and follow the link to reset your password."

A note in smaller gray text states "Didn't receive the email? Check your spam folder or click here to resend." The resend text appears as a clickable blue link.

### 4. Reset Password Screen

Users arrive at this screen by clicking the reset link sent to their email address. This screen allows them to create a new password.

#### Layout Structure

The header section remains consistent. The central card displays a lock-reset icon in a light blue circle, followed by the heading "Reset Password" and instructional text "Enter your new password below."

#### Form Elements

The form contains two fields. The **New Password field** includes a lock icon prefix, placeholder "Enter new password," and a password strength indicator identical to the registration screen. The **Confirm New Password field** includes a lock icon and placeholder "Confirm new password."

Real-time validation displays below the confirm password field. If passwords match, a green checkmark icon appears with text "Passwords match." If they don't match, a red X icon appears with text "Passwords do not match."

The **"Reset Password"** button becomes enabled only when both passwords match and meet strength requirements. After successful reset, users are redirected to the login screen with a success message displayed: "Password reset successful! Please sign in with your new password."

---

## User Flow Diagrams

### Primary Authentication Flow

The primary flow begins when a user navigates to the application. The system checks for an existing authenticated session. If a valid session exists, the user bypasses authentication and proceeds directly to the dashboard protected by the existing 4-digit PIN system. If no session exists, the user is presented with the login screen.

From the login screen, users can choose three paths. **Path One** involves entering valid credentials and clicking "Sign In," which authenticates the user and grants access to the PIN entry screen. **Path Two** involves clicking "Register Now," which navigates to the registration screen. **Path Three** involves clicking "Forgot Password," which initiates the password recovery flow.

### Registration Flow

The registration flow begins when a user clicks "Register Now" from the login screen. The user completes all required fields including full name, email, username, password, and password confirmation. Real-time validation occurs on each field, providing immediate feedback on username availability, password strength, and password matching.

The user must check the terms and conditions checkbox before the "Create Account" button becomes enabled. Upon clicking the button, the system validates all inputs server-side. If validation succeeds, the account is created, a welcome email is sent, and the user is redirected to the login screen with a success message: "Account created successfully! Please sign in."

If validation fails, appropriate error messages display next to the relevant fields in red text with error icons. Common errors include "Username already taken," "Email already registered," or "Password does not meet requirements."

### Password Recovery Flow

The password recovery flow begins when a user clicks "Forgot Password" from the login screen. The user enters their registered email address and clicks "Send Reset Link." The system validates that the email exists in the database. If the email is found, a password reset link is sent to that address and the success state is displayed.

The reset link contains a secure token with a 24-hour expiration. When the user clicks the link in their email, they are directed to the Reset Password screen. After successfully setting a new password, the user is redirected to the login screen with a confirmation message.

If the email is not found in the system, the success state is still displayed for security purposes to prevent email enumeration attacks. However, no email is actually sent.

---

## Security Considerations

### Password Requirements

Passwords must meet minimum security standards to protect user accounts. The system enforces a minimum length of eight characters and requires a combination of uppercase letters, lowercase letters, and numbers. Optional special characters are encouraged but not required. Passwords are hashed using bcrypt with a cost factor of 12 before storage, ensuring that plain-text passwords are never stored in the database.

### Session Management

Upon successful login, the system generates a secure session token stored in an HTTP-only cookie with the Secure and SameSite flags enabled. Sessions expire after 24 hours of inactivity, requiring users to re-authenticate. The existing 4-digit PIN system provides an additional layer of security for accessing sensitive pharmacy data.

### Password Reset Security

Password reset tokens are single-use and expire after 24 hours. Tokens are stored hashed in the database and are invalidated immediately after use or upon expiration. The system implements rate limiting on password reset requests to prevent abuse, allowing a maximum of three reset requests per email address per hour.

---

## Responsive Design Considerations

All authentication screens are designed to be fully responsive across desktop, tablet, and mobile devices. On desktop screens (1024px and above), the authentication card maintains a fixed maximum width of 480 pixels and is centered horizontally and vertically on the screen. The header section spans the full width of the viewport.

On tablet devices (768px to 1023px), the authentication card width adjusts to 90% of the viewport width with appropriate padding. The header section remains full-width but with reduced vertical padding to optimize screen space.

On mobile devices (below 768px), the authentication card expands to 95% of the viewport width with minimal side padding. Form input fields stack vertically with increased touch target sizes (minimum 44px height) for improved usability. The header section is simplified with a smaller logo and condensed text to preserve vertical space for the authentication form.

---

## Accessibility Features

The authentication system adheres to WCAG 2.1 Level AA accessibility standards. All form inputs include properly associated labels using the `<label>` element with `for` attributes. Error messages are announced to screen readers using ARIA live regions. Focus indicators are clearly visible on all interactive elements with a minimum contrast ratio of 3:1 against the background.

Keyboard navigation is fully supported, allowing users to tab through form fields in logical order and submit forms using the Enter key. Password visibility toggle buttons include appropriate ARIA labels such as "Show password" and "Hide password." Color is never used as the sole means of conveying information; text labels and icons accompany all color-coded indicators like password strength meters.

---

## Implementation Notes

### Frontend Components

The authentication screens should be implemented as separate route components in the React application. Recommended component structure includes `LoginPage.tsx`, `RegisterPage.tsx`, `ForgotPasswordPage.tsx`, and `ResetPasswordPage.tsx`. Shared form components such as `Input.tsx`, `Button.tsx`, and `PasswordStrengthIndicator.tsx` should be extracted to the components library for reusability.

Form validation should use a library such as React Hook Form combined with Zod for schema validation, ensuring consistent validation logic between frontend and backend. Client-side validation provides immediate user feedback, while server-side validation ensures security and data integrity.

### Backend API Endpoints

The backend should expose RESTful API endpoints for authentication operations. The `POST /api/auth/register` endpoint accepts user registration data and returns a success response or validation errors. The `POST /api/auth/login` endpoint accepts username and password credentials and returns a session token upon successful authentication.

The `POST /api/auth/forgot-password` endpoint accepts an email address and triggers the password reset email. The `POST /api/auth/reset-password` endpoint accepts a reset token and new password, validating the token before updating the user's password. All endpoints should implement rate limiting and include appropriate error handling with descriptive error messages.

### Database Schema Updates

The existing users table requires additional fields to support username/password authentication. A `username` column should be added as a unique varchar field with a maximum length of 20 characters. A `password_hash` column stores the bcrypt-hashed password as a varchar field. An `email_verified` boolean field tracks whether the user has confirmed their email address.

A new `password_reset_tokens` table stores active password reset tokens with columns for `token_hash`, `user_id`, `expires_at`, and `used_at`. This table should include an index on `token_hash` for efficient lookups and a scheduled cleanup job to remove expired tokens.

---

## Visual Design Specifications

### Color Palette

The authentication screens use the established Divalaser Software Solution color scheme. Primary actions use blue-700 (#1d4ed8) for buttons and links. Hover states darken to blue-800 (#1e40af). Background gradients use sky-50 to sky-100 for light mode. Text colors include gray-900 for headings, gray-700 for body text, and gray-500 for helper text.

Error states use red-600 (#dc2626) for error text and red-100 (#fee2e2) for error background highlights. Success states use green-600 (#16a34a) for success text and green-100 (#dcfce7) for success backgrounds. Warning states use yellow-600 (#ca8a04) for warning text.

### Typography

Headings use the system font stack with font weights of 700 (bold) for primary headings and 600 (semibold) for secondary headings. The main "Welcome Back" or "Create Account" heading uses a font size of 24px (1.5rem). Body text uses a font size of 16px (1rem) with a line height of 1.5 for optimal readability. Helper text and labels use 14px (0.875rem).

### Spacing and Layout

The authentication card includes 32px (2rem) of internal padding on all sides for desktop views, reducing to 24px (1.5rem) on tablet and 16px (1rem) on mobile. Form fields are spaced 20px (1.25rem) apart vertically. The gap between the form and the "Don't have an account?" text is 24px (1.5rem). Icon sizes within input fields are 20px (1.25rem) with 12px (0.75rem) of spacing between the icon and the input text.

---

## Conclusion

This wireframe document provides a comprehensive blueprint for implementing a secure and user-friendly authentication system for the Pharmacy API Coordination Platform. The design balances security requirements with usability considerations, ensuring that users can easily create accounts, log in, and recover access when needed. The consistent visual design and responsive layout ensure a seamless experience across all devices while maintaining the professional aesthetic of the Divalaser Software Solution brand.

Implementation of this authentication system will provide robust access control for the pharmacy platform while maintaining the existing PIN-based security layer for sensitive operations. The modular design allows for future enhancements such as two-factor authentication, social login integration, or biometric authentication without requiring significant architectural changes.

---

**Document End**
