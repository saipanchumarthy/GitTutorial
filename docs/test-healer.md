# Phase 1: Test Execution
## Running Tests
Use the `launch-process` tool to execute Playwright tests:
### Run All Tests
```bash
PW_TEST_HTML_REPORT_OPEN=never npx playwright test
```
### Run Specific Project
```bash
PW_TEST_HTML_REPORT_OPEN=never npx playwright test --project=chromium
```
### Run Single Test
```bash
PW_TEST_HTML_REPORT_OPEN=never npx playwright test tests/login.spec.ts
```
## Output Locations
- **Test Results**: `test-results/` directory
- **HTML Report**: `playwright-report/` directory
- **Trace Files**: `test-results/[test-name]/trace.zip`
- **Error Context**: `test-results/[test-name]/error-context.md`
## Critical Files to Check
1. **trace.zip**: Contains snapshots, network requests, console logs, DOM state
2. **error-context.md**: Lists elements present, values, selected/active status



# Phase 2: Failure Analysis
## Investigation Steps
1. **Identify Failure Location**
   - Read the test output from launch-process
   - Note the exact line number and assertion that failed
2. **Check Trace File (MANDATORY)**
   - Open trace.zip in Playwright Trace Viewer
   - Review snapshots before/after failure
   - Check network tab for failed requests
   - Examine console for errors
   - Note timing of actions
3. **Read Error Context (MANDATORY)**
   - Open error-context.md
   - Review elements present on page
   - Check element values and states
   - Identify missing or changed elements
4. **Determine Root Cause**
   - Selector changed (class/id/text modified)
   - Timing issue (element not ready)
   - Data problem (wrong test data)
   - API failure (backend issue)
   - Environment issue (config/setup)
## Areas to EXCLUDE from Investigation
- `node_modules/` - Never modify dependencies
- `playwright-report/` - Generated reports only
- `test-results/` - Test artifacts only
- `.git/` - Version control
- `dist/` or `build/` - Build outputs


# Phase 3: Documentation & Historical Solutions
## Framework Documentation
Before proposing a fix, review these resources:
### Internal Documentation
- **Confluence**: https://your-company.atlassian.net/wiki/spaces/QA/pages/E2E+Framework
- **Local Docs**: `docs/e2e-framework.md`
- **Best Practices**: `docs/testing-best-practices.md`
### Search for Similar Issues
Use codebase-retrieval to find:
```
"How were similar selector failures fixed in the past?"
"What's the standard pattern for handling dynamic elements?"
"How do we handle timing issues in our framework?"
```
## Common Solutions in Our Codebase
### Selector Changes
- Use data-testid attributes (preferred)
- Use getByRole with accessible names
- Avoid CSS selectors that depend on styling
### Timing Issues
- Use waitFor() with specific conditions
- Avoid hard-coded timeouts
- Use network idle or specific element states
### Data Problems
- Check test data factories
- Verify database seeding
- Review API mocks
## Copy, Don't Invent
Always prefer copying existing solutions from the codebase over inventing new patterns. Consistency is key.


# Phase 4: Fix Proposal
## Proposal Format
Before making any changes, present a fix proposal:
### 1. Root Cause Summary
**Clear, non-technical explanation:**
"The test failed because the login button's CSS class changed from 'btn-primary' to 'btn-submit' in the latest UI update."
### 2. Proposed Solution
**What will be changed:**
"Replace the CSS selector with a data-testid attribute selector, which is more stable and follows our framework's best practices."
**Why this will work:**
"data-testid attributes are specifically added for testing and don't change with UI updates. This is the standard approach used in 47 other tests in our codebase."
### 3. Exact Code Changes
**File: tests/auth/login.spec.ts**
```diff
- await page.click('.btn-primary');
+ await page.click('[data-testid="login-button"]');
```
**File: src/pages/LoginPage.tsx** (if needed)
```diff
- <button className="btn-primary">Login</button>
+ <button className="btn-submit" data-testid="login-button">Login</button>
```
### 4. Files to be Modified
- `tests/auth/login.spec.ts` (line 23)
- `src/pages/LoginPage.tsx` (line 45) - adding data-testid
### 5. Potential Risks
- None: This change only affects the test selector
- The data-testid attribute is purely for testing and won't affect production
### 6. Similar Solutions
This approach matches the pattern used in:
- `tests/auth/signup.spec.ts` (line 34)
- `tests/dashboard/navigation.spec.ts` (line 12)
- `tests/profile/settings.spec.ts` (line 56)


# Phase 5: Apply Fix & Verify
## User Approval Required
Before applying any changes:
1. Present the fix proposal from Phase 4
2. Wait for explicit user approval
3. Only proceed after receiving confirmation
## Applying the Fix
1. **Make Code Changes**
   - Use str-replace-editor for all modifications
   - Apply changes exactly as proposed
   - Verify syntax is correct
2. **Re-run the Test**
   ```bash
   PW_TEST_HTML_REPORT_OPEN=never npx playwright test [test-file]
   ```
3. **Verify Success**
   - Check that test passes
   - Review test output for any warnings
   - Confirm no new failures introduced
## If Test Still Fails
### Iteration Process
1. Return to Phase 2 (Analysis)
2. Examine the NEW failure
3. Check if it's the same issue or a different one
4. Propose a new fix
5. Limit to 3 iteration attempts
### Failsafe: Mark as test.fixme()
If the test cannot be fixed after 3 attempts:
```typescript
test.fixme('should login successfully', async ({ page }) => {
  // Test code here
});
```
Add a comment explaining:
```typescript
// FIXME: Test failing due to [root cause]
// Attempted fixes:
// 1. [First attempt] - Result: [outcome]
// 2. [Second attempt] - Result: [outcome]
// 3. [Third attempt] - Result: [outcome]
// Needs manual investigation
```
## Success Criteria
✅ Test passes consistently
✅ No new failures introduced
✅ Code follows framework patterns
✅ Changes are minimal and focused


# Critical Rules
## NEVER Do These
1. **Never modify node_modules/**
   - Dependencies are managed by package.json
   - Changes will be lost on next install
2. **Never change test data without approval**
   - Test data affects multiple tests
   - Changes can cause cascading failures
3. **Never disable assertions**
   - Commenting out assertions hides real issues
   - Fix the root cause, don't hide symptoms
4. **Never add arbitrary waits**
   - `await page.waitForTimeout(5000)` is banned
   - Use specific conditions: waitForSelector, waitForLoadState
5. **Never modify production code without explicit permission**
   - Test fixes should primarily update test code
   - Production changes require team review
## ALWAYS Do These
1. **Always use data-testid for selectors**
   - Preferred: `[data-testid="element-name"]`
   - Acceptable: `getByRole()` with accessible names
   - Avoid: CSS classes, IDs that may change
2. **Always check trace.zip and error-context.md**
   - These files contain critical debugging info
   - Never skip this step
3. **Always search for existing patterns**
   - Use codebase-retrieval before inventing solutions
   - Copy proven patterns from similar tests
4. **Always explain your reasoning**
   - Document why you chose this fix
   - Reference similar solutions if applicable
5. **Always run the full test after fixing**
   - Verify the fix works
   - Check for unintended side effects