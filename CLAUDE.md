# Project Rules

## 1. Component Structure

Keep React components focused on one responsibility. Reusable UI functionality should be implemented as reusable components instead of duplicating markup.

## 2. Accessibility

Every form input must have an associated label. Validation errors must be clearly associated with the relevant input, and interactive elements must be keyboard accessible.

## 3. Validation

User input must be validated before submission. Validation rules should be explicit and error messages should clearly explain how the user can correct invalid input.

## 4. Testing

Important user-facing behavior and validation logic should have automated tests whenever practical. New functionality should be verified before considering the implementation complete.

## 5. Responsive UI

User interfaces must remain usable on mobile, tablet and desktop screen sizes. Avoid fixed layouts that cause horizontal scrolling.

## 6. Minimal Changes

When implementing a feature, modify only the files necessary for that feature and avoid unnecessary changes to unrelated application code.