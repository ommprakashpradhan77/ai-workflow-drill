# AI-Assisted Workflow Comparison

## Overview

For this exercise, I built the same User Settings form twice using an AI-assisted development workflow. The first implementation used a short and relatively vague prompt, while the second implementation used a detailed specification containing requirements, constraints, accessibility expectations, example behaviors, and a verification process.

## Round One: Vague Prompt

The first prompt asked the AI to create a professional and responsive settings form with basic validation. The resulting implementation was useful as a starting point, but several requirements were left to the AI's interpretation. Validation was present, but the behavior and error handling were less explicit. Accessibility requirements were also not specified, so the implementation required more manual review. The vague approach was faster initially but created more uncertainty during verification.

## Round Two: Precise Prompt

The second prompt specified the exact fields, validation rules, responsive behavior, accessibility requirements, loading state, success state, and implementation constraints. It also instructed the AI to inspect the changed files, run the application, create tests, execute them, and fix failures. This produced a more predictable implementation and reduced the amount of manual correction required.

## Specific Differences

The precise branch contains more explicit validation behavior, including minimum name length, email validation, password length, and password confirmation matching. It also provides stronger accessibility support through associated labels, invalid states, and error-message associations. The second version includes a submission/loading state and a clearer success state. Testing was also added to verify important edge cases.

## AI Mistake Found During Review

During review, I found that AI-generated validation did not initially cover every required edge case consistently. In particular, password confirmation behavior required additional verification. I corrected the implementation and verified the expected behavior through testing.

## Review Effort

The vague approach required more manual interpretation and review because important behavior had not been specified. The precise approach required more effort when writing the initial prompt, but this investment reduced implementation ambiguity and made testing more systematic.

## Conclusion

This exercise showed that AI output quality depends significantly on the quality of the instructions. A precise specification, project constraints, accessibility requirements, and an explicit verification loop made the second implementation easier to review and more predictable.