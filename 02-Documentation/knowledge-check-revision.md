# Day 11 revision sheet
Written from the lesson topics and this project, not from the quiz answer key.

1. **Client and server validation.** Client checks give fast feedback without a request. They can be bypassed, so the server must check everything again before data is stored.
   In the lab, a changed request with a 1-character title was rejected by the API with 422 and shown on the field.
2. **A 600-line generated component.** Don't accept it as it is. Find the responsibilities, move network code to services, state to hooks and repeated markup to small components,
   keep tests passing after each step, and review the diff. Put a size limit in the rules file so it doesn't happen again.
3. **API base URLs.** In environment configuration (`VITE_API_BASE_URL`), with an example file in Git. Values starting with `VITE_` are in the built files, so they must never be secrets.
4. **Buttons.** A real button element, an accessible name, keyboard operation with Enter and Space, visible focus, enough contrast and size, a correct type, and a clear busy or unavailable state that does not lose focus.
