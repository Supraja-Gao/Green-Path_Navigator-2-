# Green Path Visualization Enhancement Plan

## Phase 1: Path Network Creation
- [ ] Create comprehensive green path network connecting all sustainability markers
- [ ] Design meaningful walking/cycling routes around campus
- [ ] Enhance path visualization with better colors and styling
- [ ] Add interactive features for path information

## Phase 2: Sustainability Integration
- [ ] Connect paths to sustainability markers (parking, recycling, green spaces)
- [ ] Add path descriptions highlighting environmental benefits
- [ ] Create themed routes (eco-walk, bike-friendly, shaded routes)

## Phase 3: User Experience
- [ ] Add path length and estimated walking/cycling times
- [ ] Implement path highlighting on hover/click
- [ ] Add sustainability impact metrics for each route

## Current Status: Starting Phase 1

## Ideas Feature Enhancement
- [x] Update IdeaSubmittedPage.tsx to fetch real data from /api/ideas/all
- [ ] Add approve/reject functionality to IdeaSubmittedPage.tsx calling PATCH /approve/:id
- [x] Update user Idea.tsx to refresh approved/submitted ideas lists after submit
- [x] Fix authentication token storage in AuthContext for login/logout
- [x] Add JWT token to idea submission and voting requests
- [ ] Test the full flow: user submit -> store in DB -> admin fetch and display
