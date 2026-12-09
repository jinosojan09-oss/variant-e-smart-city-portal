
# Smart City Service Portal

Web Technologies Practical Examination 2026/2027 · Set E  
Jino Jacob Sojan · Riga Nordic University

A browser-based demonstration of 30 HTML, CSS, and JavaScript tasks for a city service portal. Requests and fees are sample data.

## Open the website

Extract the ZIP and open **index.html** in a browser. No installation, account, or server is required. Select **Tasks** and use the task index to navigate. Allow the browser's input dialogs for tasks 9, 20, and 21.

The form keeps submitted requests in memory while the Tasks page is open. Reset clears the form and every complaint shown in the table. Use fictional contact information.

## Demo walkthrough

1. From Home, choose **Browse all 30 tasks**. Try “Water leak! #Riga” in task 6, then use task 11 to see the new fees after a 10% increase.
2. In task 15, enter 60 and 4 and choose Divide. In task 20, try the 10-digit reference `0123456789` to show that leading zeros are preserved.
3. In task 24, enter the name Mara Example, age 24, email `mara@example.com`, mobile `+371 2000 0000`, category Water Services, a complaint, and a date. Show the table in task 25 and confirmation in task 26. Return to task 24 and click Reset form and results.
4. In task 28, display the three sample request objects. In task 29, start, pause, resume, and reset the timer. In task 30, double-click the sample request card to clear its result.
5. The `screenshots` folder shows each task using sample inputs, along with the dashboard, profile, about page, and mobile layouts.

## JavaScript and design notes

- The six task categories cover complaint text (1–6), arrays (7–14), calculations (15–19), input validation (20–23), registration (24–26), and objects, time, and events (27–30).
- Task 10 displays a zero-based array index. Tasks 13 and 14 use `splice()` on independent copies of the original categories. Task 11 uses `map()` to calculate the 10% increases. Task 12 uses a numeric comparison when sorting fees.
- Task 5 replaces all case-insensitive whole-word matches. Task 6 counts literal spaces and punctuation or symbols.
- Task 23 checks the minimum age of 18, and task 24 applies the same check before adding a request. User-entered text is rendered through `textContent`.
- The elapsed-time timer uses `performance.now()` and `setInterval()`. Pause keeps the elapsed time, Resume continues it, and Reset returns to zero.
- The homepage skyline illustration is bundled locally. The profile uses the student's name, course, and institution. The website does not collect a student ID.

## GitHub

To publish from an empty GitHub repository, clone the included Git bundle, add the GitHub repository URL as a remote, and push the `main` branch. For optional GitHub Pages hosting, configure Pages to publish `main` from the repository root.

