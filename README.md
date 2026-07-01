# Zim Icons

Zim Icons is an open-source icon ecosystem for Zimbabwean brands, public services, culture, tourism, transport, agriculture, and technology. The project is designed to become the Zimbabwean equivalent of widely adopted icon libraries while remaining scalable enough to expand across Africa.

## Why this project exists

Zimbabwe has a rich set of organizations, public institutions, cultural symbols, and digital services that are often missing from mainstream icon libraries. Zim Icons addresses that gap with a consistent, accessible, and professionally maintained collection of SVG assets and framework-specific packages.

## Current focus

- Mobile money and payments
- Banks and financial services
- Telecommunications
- Government and public services
- Universities, colleges, and education
- Retail, tourism, culture, agriculture, and transport

## Repository structure

- icons/ — source SVG assets and metadata
- packages/react — React component generation
- packages/react-native — React Native and Expo-ready SVG components
- packages/flutter — Flutter widgets and helpers
- website — documentation website source
- docs/ — contributor and maintainer documentation
- scripts/ — asset validation and generation workflows
- .github/ — automation, templates, and contribution tooling

## Getting started

1. Clone the repository.
2. Add SVG assets to the icons/svg folder.
3. Update icons/manifest.json.
4. Run npm run generate:react.
5. Run npm run validate:icons.

## Status

The repository now includes a strong monorepo foundation, contributor documentation, automation scripts, and initial icon assets for the first wave of Zimbabwe-focused brands.
