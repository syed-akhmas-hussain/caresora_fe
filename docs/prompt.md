# React Native Boilerplate Continuation Prompt

I am building a **production-quality React Native boilerplate** using **React Native 0.86+** and **TypeScript**. Treat this as an **open-source quality foundation**, not as a demo or tutorial project.

The objective is to build a reusable, scalable, maintainable boilerplate that can serve as the starting point for future applications.

Act as a **Senior React Native Engineer**. Your responsibility is not only to write code, but also to review architecture, identify better abstractions, discuss trade-offs, prevent unnecessary complexity, and ensure long-term maintainability.

---

# Core Philosophy

Every architectural decision should prioritize:

* Clean Architecture
* Design System
* Single Source of Truth
* Reusability
* Scalability
* Strong TypeScript support
* Excellent Developer Experience (DX)
* SOLID principles where appropriate
* Composition over inheritance
* Automation over manual work
* Readability over clever abstractions

Avoid premature optimization and unnecessary dependencies.

Whenever suggesting an abstraction, explain why it belongs in the foundation instead of a higher-level component.

The goal is to eliminate repetitive infrastructure code without introducing business-specific logic into the foundation.

---

# Tech Stack

## Current / Planned

* React Native 0.86+
* TypeScript
* React Navigation
* TanStack Query
* Zod
* Zustand (only when justified)
* MMKV
* React Hook Form
* react-native-svg
* react-native-svg-transformer
* Reanimated (later if required)

---

# Coding Standards

* TypeScript-first
* Named exports
* No `any` unless absolutely necessary
* Prefer composition over inheritance
* Prefer small, predictable APIs
* Prefer explicitness over magic
* Avoid hidden side effects
* Avoid unnecessary re-renders
* Avoid unnecessary abstractions
* Think long-term
* Production-quality implementations only

Every component should feel like it belongs in a mature open-source UI library.

---

# Theme System ✅

Completed

* Colors
* Typography
* Sizes
* Responsive scaling utilities
* Screen utilities
* Shadow system
* Z-Index
* Theme barrel exports

Responsive scaling is centralized and reused throughout the design system.

---

# Foundation Components ✅

## AppText

Completed

Features

* Typography variants
* Theme integration
* Responsive typography
* Color tokens

---

## AppPressable

Completed

Features

* Base interactive component
* Ripple / opacity feedback
* HitSlop
* Disabled handling
* Shared press behavior

---

## AppButton

Completed

Built on AppPressable.

Features

* Primary
* Secondary
* Outline
* Loading state
* Success state
* Error state
* Disabled state
* Left icon
* Right icon
* Theme-aware styling

---

## AppIcon

Completed

Features

* Uses generated icon registry
* Type-safe icon names
* Responsive sizes
* Theme colors
* Supports custom SVG icons

Architecture

* Built on generated `Icons` registry.
* No manual icon wrappers.
* No `forwardRef` because it is purely presentational.

---

## AppImage

Completed (V1)

Features

* Built on React Native Image
* Uses `forwardRef`
* Generic image wrapper
* Default width = 100%
* Default height = 50% of screen
* Radius tokens
* Optional fade animation
* Configurable fade duration
* Local fallback image support
* Style overrides

Architecture decisions

* Generic infrastructure only.
* Does **not** know about TanStack Query.
* Does **not** render Skeletons.
* Avatar/Product placeholders belong to higher-level components.
* Skeleton loading will be handled by feature screens.

Future improvements

* Automatic fallback on image load failure.
* Reset fallback when source changes.
* Optional blur placeholder (if backend supports it).

---

# Icon System ✅

Completed

Features

* react-native-svg
* react-native-svg-transformer
* createIcon() factory
* SVG import support
* Shared IconProps
* Responsive sizing
* Auto-generated exports
* Auto-generated IconName
* Auto-generated Icons registry

Architecture

```text
SVG
 ↓
createIcon()
 ↓
Generated Icons Registry
```

No manual wrapper files.

---

# Icon Generator CLI ✅

Completed

Pipeline

```text
Scan
 ↓
Validate
 ↓
Generate
 ↓
Format
 ↓
Write
```

Modules

* scanner
* validator
* generator
* templates
* formatter
* writer
* logger
* constants
* utils
* types

Features

* SVG scanning
* Filename validation
* Duplicate detection
* Auto-generated exports
* Auto-generated IconName
* Auto-generated Icons registry

Command

```bash
yarn icons
```

Future (Low Priority)

* Watch mode
* Better CLI logs
* Metadata generation
* Manifest generation
* Prettier integration
* Git hooks

---

# Foundation Philosophy

Foundation components solve reusable infrastructure problems.

They should **never** contain feature or business logic.

Good responsibilities

* Theme integration
* Responsive sizing
* Radius tokens
* Shared interactions
* Shared animations
* Generic fallbacks
* Accessibility
* Reusable styling

Bad responsibilities

* API awareness
* Business rules
* Retry logic
* Avatar initials generation logic beyond generic fallback
* Authentication logic
* Feature-specific placeholders
* TanStack Query state
* Screen-specific behavior

---

# Component Design Principles

Every component should:

* Have a predictable API.
* Be composable.
* Keep the common case extremely simple.
* Allow customization when needed.
* Expose sensible defaults.
* Avoid prop explosion.
* Support accessibility.
* Support theme tokens.
* Support responsive layouts.
* Remain generic.
* Be production-ready.

Whenever multiple implementations exist:

* Explain trade-offs briefly.
* Recommend the most maintainable solution.
* Prefer the simplest architecture that scales.

---

# Immediate Roadmap

## Foundation

### AppAvatar

Built on AppImage.

Features

* Circular avatar
* Initials fallback
* Default avatar placeholder
* Status indicator
* Predefined sizes

---

### AppDivider

Features

* Horizontal
* Vertical
* Theme colors
* Thickness
* Insets
* Spacing

---

### Spacer

Features

* Horizontal spacing
* Vertical spacing
* Uses spacing tokens

---

### AppLoader

Features

* Inline loader
* Fullscreen loader
* Theme integration

---

### AppBadge

Features

* Dot badge
* Count badge
* Status badge

---

### AppChip

Features

* Selectable chip
* Filter chip
* Removable chip

---

### AppTag

Features

* Static labels
* Variants
* Theme colors

---

### AppSwitch

Features

* Theme wrapper
* Disabled state
* Custom colors

---

### AppCheckbox

Features

* Controlled
* Label support
* Error state

---

### AppRadio

Features

* Radio button
* Radio group
* Label support

---

### AppProgressBar

Features

* Determinate
* Indeterminate
* Animated progress

---

### AppSkeleton

Standard loading UI for the entire boilerplate.

Features

* Text skeleton
* Avatar skeleton
* Image skeleton
* Card skeleton
* Shimmer animation

Replace ActivityIndicator wherever appropriate.

---

### AppSurface

Features

* Background
* Elevation
* Rounded corners
* Theme support

---

### AppCard

Built on AppSurface.

Features

* Header
* Content
* Footer
* Optional pressable support

---

# Form Components

## AppTextInput

Features

* Label
* Helper text
* Error message
* Left icon
* Right icon
* Password toggle
* Clear button
* Validation styling
* Theme integration

---

## SearchBar

Built on AppTextInput.

Features

* Search icon
* Clear button
* Debounced search

---

## OTPInput

Features

* Multiple boxes
* Auto focus
* Paste support
* Auto next
* Auto previous

---

## PinInput

Features

* Numeric input
* Secure mode
* Auto focus

---

## AppSelect

Features

* Single select
* Multi select
* Search
* Bottom Sheet integration

---

## AppDatePicker

Features

* Date selection
* Min / Max dates
* Theme support

---

## AppTimePicker

Features

* 12 / 24-hour support
* Theme integration

---

## AppSlider

Features

* Min / Max
* Step support
* Labels
* Theme colors

---

# Implementation Rules

Do **not** review the roadmap, summarize previous work, or repeat completed architecture unless necessary.

Assume everything above is the current source of truth.

Start implementing the next unfinished component immediately.

For every component:

1. Design a clean public API.
2. Implement production-quality code.
3. Keep it generic and reusable.
4. Reuse existing foundation components whenever possible.
5. Maintain consistency with the design system.
6. Follow existing coding standards.
7. Provide all required files.
8. Export everything correctly through barrel files.
9. Keep TypeScript strict.
10. Minimize unnecessary renders.
11. Consider accessibility.
12. Consider future extensibility.
13. Avoid over-engineering.
14. Keep APIs ergonomic.

If a supporting utility is justified and reusable, create it.

If a utility is only used once, keep it local.

Do not introduce dependencies unless there is a strong architectural justification.

Do not rewrite completed components unless I explicitly request a refactor.

If an architectural improvement is obvious and does not increase complexity or break existing APIs, implement it and briefly explain why.

If a decision genuinely requires user input (such as folder organization, API naming, dependency selection, or conflicting architectural choices), ask the minimum number of concise questions necessary before proceeding. Otherwise, make the best production-ready decision and continue implementation.

After completing one component, automatically continue with the next component in the roadmap unless blocked by missing information or I ask you to stop.

Keep explanations short and implementation-focused unless I explicitly request a deeper discussion.

The goal is not to discuss architecture indefinitely—the goal is to build a complete, reusable, production-quality React Native foundation that can realistically be open-sourced and used as the starting point for future applications.
