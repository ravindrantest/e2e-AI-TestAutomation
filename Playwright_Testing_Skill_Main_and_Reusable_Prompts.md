# Playwright Testing Skill – Main and Reusable Prompts

## Purpose

This document contains the prompts to use after the **Playwright Testing Skill** has been added to, and successfully loaded by, the AI tool.

The Skill contains the reusable project instructions and standards. These prompts tell the AI what task to perform.

- **Skill (`SKILL.md`):** Defines how the AI should work.
- **Main prompt:** Starts the project or asks the AI to implement the initial functionality.
- **Follow-up prompt:** Requests another functionality using the existing project.

> **Important:** Saving a `SKILL.md` file in a repository does not guarantee that every AI tool will load it automatically. Confirm that the tool supports Skills and that this Skill is available to the current session.

---

# Prompt 1 – Main Prompt: Initial Project and Login Automation

Use this prompt after adding the Playwright Testing Skill to your AI tool.

```text
MAIN PROMPT – PLAYWRIGHT AUTOMATION PROJECT

Act as a Senior Playwright Automation Engineer.

Use the Playwright Testing Skill available in this project. Follow the instructions, coding standards, framework architecture, locator strategies, Cucumber guidelines, Page Object Model practices, and execution guidelines defined in the Skill.

1. PROJECT DETAILS

- Application Name: LeafTaps
- Application URL: https://leaftaps.com/opentaps/control/main
- Module: Login
- Functionality: Login
- Technology: Playwright with TypeScript
- Test Framework: Playwright Test / Cucumber (as specified in the Skill)
- Design Pattern: Page Object Model (POM)

2. TASK

Create the initial automation project and automate the Login functionality.

3. APPLICATION FLOW

Follow the steps below:

1. Launch the browser using the framework configuration.
2. Navigate to the application URL.
3. Identify the username and password fields.
4. Enter the authorized username and password supplied for this task.
5. Click the Login button.
6. Verify that the user has successfully logged in.
7. Validate the expected landing page or dashboard.
8. Capture useful execution evidence where supported by the framework.

4. IMPLEMENTATION REQUIREMENTS

- First inspect the existing repository and understand its structure.
- Check whether a Playwright project already exists.
- Reuse the existing project and configuration wherever possible.
- Do not create duplicate configuration files, page classes, step definitions, or utilities.
- If the project does not exist, initialize it according to the Playwright Testing Skill.
- Use TypeScript.
- Follow Page Object Model.
- Keep page locators and page actions inside the appropriate page class.
- Keep test logic or Cucumber step definitions separate from page implementation.
- Use reusable methods for common actions.
- Prefer reliable Playwright locators such as getByRole, getByLabel,
  getByPlaceholder, and getByText wherever appropriate.
- Avoid brittle selectors and unnecessary XPath.
- Use Playwright auto-waiting and web-first assertions.
- Do not use waitForTimeout() unless there is a clearly justified reason.
- Do not hardcode credentials in the source code. Use the project's
  approved environment-variable or configuration approach.
- Follow the naming conventions and coding standards in the Skill.
- Add meaningful assertions for the login result.
- Handle errors and failures appropriately.
- Do not modify unrelated files.

5. EXECUTION AND VALIDATION

- Install only the dependencies required by the existing project.
- Run the relevant test using the project's existing execution command.
- Review the execution result.
- Fix implementation issues found during execution.
- Do not claim that the test passed unless it was actually executed
  and the result confirms success.

6. FINAL OUTPUT

After implementation, provide:

1. Summary of the files created or modified.
2. Explanation of the framework structure.
3. Login automation flow.
4. Locators and assertions used.
5. Commands to execute the test.
6. Actual execution result.
7. Any assumptions, missing information, or issues that need attention.

Important:
Follow the Playwright Testing Skill throughout the implementation.
Do not introduce a new framework architecture when an existing
project architecture is already available.
```

---

# Prompt 2 – Reusable Follow-up Prompt: Implement Another Functionality

Use this prompt after the initial project and Login functionality have been implemented.

Replace the module and functionality details for each new requirement.

```text
FOLLOW-UP PROMPT – IMPLEMENT A NEW FUNCTIONALITY

Act as a Senior Playwright Automation Engineer.

Continue working in the existing Playwright automation project.
Use the Playwright Testing Skill and follow the same framework
architecture, coding standards, TypeScript conventions, Cucumber
guidelines, Page Object Model practices, and locator strategies.

1. FUNCTIONALITY DETAILS

- Application Name: Leaftaps
- Application URL:http://leaftaps.com/opentaps/control/main
- Module: Lead Module
- Functionality: Create Lead
- Requirement / User Story: Create Lead
- Expected Result: Lead Sucessfully created and viewed

2. TASK

Implement automation for the specified functionality by reusing
the existing Playwright framework.

3. APPLICATION FLOW

Follow the business flow below:

1. Launch the application using the existing framework.
2. Log in using the existing login implementation, where required.
3. Navigate to the specified module.
4. Perform the actions required for the functionality.
5. Validate the expected result using appropriate assertions.
6. Capture execution evidence where supported.

Business steps:
[PROVIDE THE FUNCTIONAL STEPS HERE]

4. IMPLEMENTATION REQUIREMENTS

- Inspect the existing project before making changes.
- Reuse the existing Browser, Page, fixtures, configuration,
  utilities, hooks, page objects, and step definitions wherever applicable.
- Reuse the existing Login implementation. Do not duplicate login logic.
- Create or update only the files required for this functionality.
- Follow the existing Page Object Model structure.
- Keep locators and page actions in the relevant page class.
- Keep test scenarios and step definitions separate from page logic.
- Reuse existing methods before creating new methods.
- Use reliable Playwright locators.
- Use appropriate assertions to validate the expected result.
- Follow existing naming conventions and formatting.
- Do not hardcode credentials or duplicate test data unnecessarily.
- Do not change unrelated existing functionality.
- Do not create a separate framework or a second configuration.

5. VALIDATION

- Execute the new scenario or test.
- Check the actual execution result.
- Fix failures caused by the implementation.
- Ensure existing tests are not unintentionally affected.
- Clearly report tests that were not executed.

6. FINAL OUTPUT

Provide:

1. Files created or modified.
2. New page methods or reusable methods added.
3. Scenario or test implementation summary.
4. Assertions used.
5. Execution command.
6. Actual execution result.
7. Any outstanding issues.

Important:
Continue using the existing project. Do not rebuild the framework.
```

## Example: Create Lead

Use the reusable follow-up prompt with the following details:

```text
FUNCTIONALITY DETAILS

- Application Name: Leaftaps CRM
- Application URL: http://leaftaps.com/opentaps/control/main
- Module: Leads
- Functionality: Create Lead
- Technology: Playwright with TypeScript
- Framework: Existing Playwright + Cucumber + POM project

Business steps:

1. Launch the Leaftaps application.
2. Log in using the authorized credentials.
3. Navigate to the Leads module.
4. Select Create Lead.
5. Enter the required lead details.
6. Submit the form.
7. Verify that the lead is created successfully.
8. Validate the created lead details.
```

## Example: Edit Lead

```text
FUNCTIONALITY DETAILS

- Application Name: Leaftaps CRM
- Application URL: http://leaftaps.com/opentaps/control/main
- Module: Leads
- Functionality: Edit Lead
- Technology: Playwright with TypeScript
- Framework: Existing Playwright + Cucumber + POM project

Business steps:

1. Launch the Leaftaps application.
2. Log in using the existing login implementation.
3. Navigate to the Leads module.
4. Search for the lead that needs to be updated.
5. Open the matching lead record.
6. Select the Edit option.
7. Update the required lead details.
8. Save the changes.
9. Verify that the lead details are updated successfully.
```

## Example: Delete Lead

```text
FUNCTIONALITY DETAILS

- Application Name: Leaftaps CRM
- Application URL: http://leaftaps.com/opentaps/control/main
- Module: Leads
- Functionality: Delete Lead
- Technology: Playwright with TypeScript
- Framework: Existing Playwright + Cucumber + POM project

Business steps:

1. Launch the Leaftaps application.
2. Log in using the existing login implementation.
3. Navigate to the Leads module.
4. Search for the lead that needs to be deleted.
5. Select the matching lead record.
6. Perform the Delete action.
7. Handle the confirmation dialog, if present.
8. Verify that the lead is no longer available in the list.
```

---

# Prompt 3 – Code Review Prompt

Use this prompt after implementing a functionality or completing a set of automation scripts.

```text
CODE REVIEW – PLAYWRIGHT AUTOMATION PROJECT

Act as a Senior Playwright Automation Engineer and Code Reviewer.

Review the existing Playwright automation implementation using
the standards defined in the Playwright Testing Skill.

Review the following areas:

1. PROJECT STRUCTURE
   - Check whether the existing framework architecture is followed.
   - Check Page Object Model implementation.
   - Identify duplicate or unnecessary files.

2. NAMING CONVENTIONS
   - Check class, method, variable, feature, scenario, and step names.
   - Ensure names are meaningful and consistent.

3. LOCATORS
   - Review locator reliability and maintainability.
   - Prefer user-facing Playwright locators where appropriate.
   - Identify brittle selectors and unnecessary XPath.

4. CODE QUALITY
   - Check readability, formatting, and maintainability.
   - Identify duplicate code and opportunities for reusable methods.
   - Check TypeScript types and avoid unnecessary use of any.

5. FUNCTIONALITY
   - Verify that the implementation follows the expected business flow.
   - Check assertions and expected-result validation.
   - Identify missing positive and negative validations where relevant.

6. PLAYWRIGHT BEST PRACTICES
   - Check auto-waiting and web-first assertions.
   - Identify unnecessary waitForTimeout() usage.
   - Check browser, context, and page lifecycle handling.
   - Review error handling and test-data management.

7. CUCUMBER AND POM
   - Check feature-file readability.
   - Check step-definition responsibilities.
   - Check that page-specific implementation remains in page classes.
   - Identify duplicated step definitions or page methods.

OUTPUT FORMAT

CODE REVIEW REPORT

Repository:
Reviewer:

FILE: [FILE NAME]

Code Working Status:
[Working / Not Working / Not Executed]

NAMING CONVENTION:
[Findings]

COMMENTS:
[Findings]

FORMATTING:
[Findings]

FUNCTIONALITY:
[Findings]

Best Practices:
[Findings]

Strengths:
[Positive observations]

Issues to Fix:
[List actionable corrections]

Overall Review:
[Summary]

Do not modify the code during the review unless explicitly requested.
Do not claim that code is working unless it has been executed.
Clearly distinguish confirmed defects from recommendations.
```

---

# Prompt 4 – Fix Issues Identified During Code Review

Use this prompt after reviewing the code and receiving the review report.

```text
FIX PLAYWRIGHT AUTOMATION CODE REVIEW ISSUES

Act as a Senior Playwright Automation Engineer.

Review the Code Review Report and fix the confirmed issues in the
existing Playwright automation project.

Instructions:

1. Inspect the reported files and understand the existing implementation.
2. Fix only the issues identified in the review report.
3. Follow the Playwright Testing Skill.
4. Preserve the existing framework architecture and Page Object Model.
5. Reuse existing methods and utilities.
6. Do not introduce duplicate files or unnecessary changes.
7. Do not change unrelated functionality.
8. Execute the affected tests after making the changes.
9. Report the files modified and the corrections made.
10. Provide the actual test execution result.

CODE REVIEW FINDINGS:
[PASTE THE CODE REVIEW REPORT HERE]
```

---

# Usage Guide

| Step | Action | Prompt / Resource |
|---|---|---|
| 1 | Add the Playwright Testing Skill to the AI tool and confirm it is loaded. | `SKILL.md` |
| 2 | Start the initial project and implement Login automation. | Prompt 1 – Main Prompt |
| 3 | Implement another module or functionality in the same project. | Prompt 2 – Follow-up Prompt |
| 4 | Review the implementation. | Prompt 3 – Code Review Prompt |
| 5 | Fix the reported issues. | Prompt 4 – Fix Issues Prompt |
| 6 | Continue implementing additional functionality. | Reuse Prompt 2 |

## Important Guidelines

- The Skill defines the project-wide rules; prompts define the task.
- Use the Main Prompt once to establish the initial project and first functionality.
- Use the Follow-up Prompt for subsequent functionalities.
- Always ask the AI tool to inspect the repository before modifying files.
- Reuse the existing framework instead of generating a new project for every functionality.
- Provide clear application details, business steps, and expected results.
- Supply credentials securely through the project's approved configuration; do not paste real passwords into reusable prompt files.
- Review generated code and verify execution results before considering the task complete.

**Remember:** Skill = How the AI should work. Prompt = What the AI should do.
