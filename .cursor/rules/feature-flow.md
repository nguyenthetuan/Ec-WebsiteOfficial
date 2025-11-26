++ feature-flow
description: Enforce 5-layer architecture (Page -> Client Component -> API Route -> Helper -> Backend) for all features inside the folder.
globs:
  - "EC-WebOfficial/src/app/(site)/(navbar-fixed)/**"
  - "EC-WebOfficial/src/components/**"
  - "EC-WebOfficial/src/lib/api/**"

## Flow contract

### 1. Page
- Only metadata/dynamic flags + render client component via Suspense.
- No network logic, no validation, no async fetching.

### 2. Client Component
- Must include `"use client"`.
- Handles UI state, form state, validation, and user interactions only.
- **Must call local API Routes using `useSWRMutation` with an axios trigger.**
- Allowed pattern:
  ```ts
  const { trigger, isMutating, error } = useSWRMutation(
    "/api/.../route",
    (url, { arg }) => axios.post(url, arg)
  );
