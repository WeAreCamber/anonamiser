# Product Requirements Document: A-non-AI-miser

## 1. Introduction
**A-non-AI-miser** is a satirical, curmudgeonly blog written from the first-person perspective of a fictional ageing luddite. The blog is deliberately low-tech, anti-algorithm, and visually stuck in the early 2000s.

## 2. Goals & Objectives
- **Core Loop**: Publish weekly rants against technology.
- **Aesthetic**: Deliberately clunky, early 2000s design.
- **KPIs**: Return readership, social sharing (ironic), Patreon conversion.

## 3. User Personas
- **The Author**: A grumpy man who types with two fingers, hates AI, and refuses to use modern tech features.
- **The Reader**: Tech-savvy users who find the anti-tech stance hilarious and refreshing.

## 4. Functional Requirements

### 4.1. Public Pages
- **Home Page**:
  - Displays the latest "rant" (blog post).
  - List of previous rants.
  - "Running sidebar" of things the author currently hates.
- **About Page**:
  - Bio written in deliberately poor formatting (e.g., Comic Sans, bad spacing).
  - No "contact" form (author doesn't want emails).

### 4.2. Features NOT Included
- No comments section ("I don't want your opinions").
- No newsletter signup ("I don't do email blasts").
- No tracking pixels (respects privacy, fits the brand).

### 4.3. Admin/Content Management (Internal)
- Simple way to add new rants (via D1 database or Markdown files).
- *For MVP, we will assume content is managed via database entries or direct code updates if no admin UI is requested yet.*

## 5. Non-Functional Requirements
- **Performance**: Fast loading (static/minimal JS).
- **Design**:
  - Fonts: Times New Roman, Courier New, Comic Sans (for emphasis).
  - Colors: High contrast, maybe beige background, blue links.
  - Layout: Table-based look (simulated with CSS), visible borders.
- **Tech Stack**: Cloudflare Pages + D1 (Database).

## 6. Monetisation (Future/Links)
- Links to Patreon/Substack.
- Merch placeholders.
