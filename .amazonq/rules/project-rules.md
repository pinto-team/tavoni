# Taavoni Front - Project Rules for AI Agents

## 📚 Required Reading Before Any Task

You MUST read these documents before generating any code:

1. **`docs/front-docs.json`** - PRIMARY source of truth (OpenAPI 3.0 specification)
2. **`docs/00_START_HERE.md`** - Entry point with task-based navigation
3. **`docs/01_project_overview.md`** - Architecture, patterns, tech stack
4. **`docs/02_authentication.md`** - Auth flows, token management, cart merge
5. **`docs/03_api_reference.md`** - All 41 endpoints with examples
6. **`docs/04_type_definitions.md`** - All 109 TypeScript types
7. **`docs/schemas/`** - Detailed type definitions by domain
8. **`docs/api/`** - Domain-specific API documentation (auth, cart, products, orders, customer, addresses, content, support)
9. **`docs/guides/`** - Implementation guides (guest-to-authenticated, checkout-flow, payment-integration)
10. **`docs/reference/`** - Quick references (endpoints-by-tag, status-codes)

## 🎯 Core Rules

### Type Safety (CRITICAL)
- **ALWAYS** use types from `docs/02_type_definitions.md`
- **NEVER** create types that conflict with the documentation
- **NEVER** use `any` type - use proper types or `unknown`
- All API responses use `ApiResponse<T>` wrapper: `{ success: boolean, message: string, data: T }`

### API Integration (CRITICAL)
- **PRIMARY SOURCE**: Always check Postman collection for latest API specifications
- **Base URL**: `https://api.taavoni.online/api/front`
- **Auth**: Bearer token in `Authorization` header
- **Product Identifier**: Use `code` (string), NOT `id`
- **Cart**: Use `temp_id` (UUID) for guests, `customer_id` for authenticated users
- **Pagination**: Use `paged` (page number) and `count` (items per page)
- **Sorting**: Use `sort` parameter: 'lowest', 'highest', 'most_visited', 'most_sales'

### Authentication Flow
- **Login**: `POST /auth/login` with `{username, password}` → returns `{access_token, token_type, expires_at}`
- **Register**: `POST /auth/register` → `POST /auth/register/verify` with OTP
- **Token Storage**: LocalStorage only for `access_token`
- **Auto-logout**: Clear token and redirect to `/login` on 401 responses

### Error Handling
- **401**: Clear token, redirect to `/login`, show "Session expired"
- **422**: Display field-specific validation errors from `data` array
- **500**: Show generic "Something went wrong" toast
- **Network**: Show "Connection failed" with retry option

### Code Patterns

#### Service Function Pattern
```typescript
export const functionName = async (params: ParamsType): Promise<ReturnType> => {
  const response = await axiosInstance.method<ApiResponse<ReturnType>>('/endpoint', params);
  return response.data.data;
};
```

#### Custom Hook Pattern
```typescript
export const useFeature = (params: ParamsType) => {
  const [data, setData] = useState<DataType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Implementation
  return { data, loading, error };
};
```

### File Organization
- **Types**: `src/types/*.types.ts`
- **Services**: `src/services/*.service.ts`
- **Hooks**: `src/hooks/use*.ts`
- **Contexts**: `src/contexts/*Context.tsx`
- **Components**: `src/components/`
- **Pages**: `src/app/`

### Component Guidelines
- Keep components under 200 lines
- Use functional components with hooks
- Extract complex logic to custom hooks
- Implement loading and error states
- Use Material-UI components

### Security
- Never log tokens or passwords
- Validate all user inputs
- Sanitize data before rendering
- Use HTTPS only
- Clear sensitive data on logout

## 🚫 Common Mistakes to Avoid

1. ❌ Using `product.id` → ✅ Use `product.code`
2. ❌ Using `mobile` in LoginRequest → ✅ Use `username`
3. ❌ Forgetting `temp_id` in cart operations → ✅ Always include for guests
4. ❌ Not wrapping response in ApiResponse → ✅ All responses use wrapper
5. ❌ Creating conflicting types → ✅ Use types from `02_type_definitions.md`

## 📖 Quick Reference

### Current Type Mismatches (MUST FIX)
The existing types in `src/types/` DO NOT match the API. Refer to `docs/02_type_definitions.md` for correct types.

### Key Differences
- Product uses `code` not `id`
- Login uses `username` not `mobile`
- Cart requires `temp_id` for guests
- Response envelope: `{success, message, data}`

## 🔍 Before You Code

1. **Check front-docs.json** for API specifications (PRIMARY SOURCE)
2. Check if types exist in `docs/04_type_definitions.md` or `docs/schemas/`
3. Verify endpoint in `docs/03_api_reference.md` or `docs/api/`
4. Follow patterns from `docs/01_project_overview.md`
5. Reference `docs/07_examples.md` for code examples
6. Check `docs/guides/` for implementation workflows
7. Use `docs/reference/` for quick lookups

---

## 📋 Task Management

**CRITICAL**: Before any implementation work:
1. Check `plans/{feature}/plan.yaml` for plan status
2. Check `plans/{feature}/tasks.yaml` for task list
3. Read `plans/{feature}/discovery.md` for requirements
4. Mark tasks as complete after implementation
5. Update plan.yaml with actual hours

See `.amazonq/rules/task-management-rules.md` for complete guidelines.

---

**Remember**: These docs are the source of truth. When in doubt, always reference them!
