
"use strict";

const categories = ["Roads and Transport", "Waste Collection", "Water Services", "Street Lighting", "Parks and Recreation"];
const charges = [45, 15, 32, 20, 10];
const records = [];
const sampleRequests = [
  { id: 1042, category: "Water Services", description: "Water leak on Brīvības iela", date: "2026-12-03", status: "Inspection scheduled" },
  { id: 1043, category: "Street Lighting", description: "Street lamp out near the bus stop", date: "2026-12-04", status: "Assigned" },
  { id: 1044, category: "Waste Collection", description: "Missed recycling collection", date: "2026-12-05", status: "Received" }
];

const byId = (id) => document.getElementById(id);
const money = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
const euros = (value) => money.format(value);
const reverse = (value) => [...value].reverse().join("");
const words = (value) => value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [];
const digits = (value) => /^\d+$/.test(value);
const sum = (values) => values.reduce((total, value) => total + value, 0);
const totalServiceCost = (...prices) => sum(prices);
const taxAmount = (charge, percentage) => charge * (percentage / 100);
const isPalindrome = (reference) => reference === reverse(reference);
const totalRequests = (...counts) => sum(counts);

function output(task, value, isError = false) {
  const box = byId("out-" + task);
  box.classList.toggle("error", isError);
  if (Array.isArray(value)) {
    const list = document.createElement("ol");
    value.forEach((value) => {
      const row = document.createElement("li");
      row.textContent = value;
      list.append(row);
    });
    box.replaceChildren(list);
  } else {
    box.textContent = value;
  }
}

function calculate(a, b, operation) {
  const operations = [() => a + b, () => a - b, () => a * b, () => a / b];
  if (operation === 3 && b === 0) throw new Error("Division by zero is undefined.");
  const answer = operations[operation]();
  if (!Number.isFinite(answer)) throw new Error("The result is too large.");
  return answer;
}

function ask(message) {
  const entry = window.prompt(message);
  if (entry === null) throw new Error("Popup cancelled. Run the task again to retry.");
  if (!entry.trim()) throw new Error("Enter a value in each popup.");
  return entry.trim();
}

function categoryListAfterSplice(index, replacement) {
  const list = [...categories];
  if (replacement === undefined) list.splice(index, 1);
  else list.splice(index, 1, replacement);
  return list;
}

function checkAdult(age) {
  if (!Number.isSafeInteger(age) || age < 18) throw new Error("The citizen must be at least 18 years old.");
}

function checkPhone(value) {
  if (!/^\+?[\d ()-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, ""))) {
    throw new Error("Enter a valid contact number with 7 to 15 digits.");
  }
}

function showRecords() {
  const table = byId("records");
  table.replaceChildren();
  records.forEach(({ name, email, mobile, category, complaint, date }) => {
    const row = table.insertRow();
    [name, email, mobile, category, complaint, date].forEach((value) => {
      row.insertCell().textContent = value;
    });
  });
  const count = records.length;
  output(25, count ? count + (count === 1 ? " complaint submitted." : " complaints submitted.") : "No complaints submitted.");
}

const tasks = {
  1: ([value]) => reverse(value),
  2: ([value]) => {
    const chars = [...value];
    if (chars.length < 2) throw new Error("Enter at least two characters.");
    return "First: " + chars[0] + " · Second: " + chars[1] + " · Last: " + chars.at(-1);
  },
  3: ([value]) => {
    const longest = words(value).reduce((best, word) => [...word].length > [...best].length ? word : best, "");
    if (!longest) throw new Error("Enter a complaint that contains a word.");
    return "Longest word: " + longest;
  },
  4: ([value]) => value.toLocaleUpperCase(),
  5: ([description, search, replacement]) => {
    if (words(search.trim()).length !== 1 || words(search.trim())[0] !== search.trim()) {
      throw new Error("Enter one whole word to replace.");
    }
    let count = 0;
    const updated = description.replace(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu, (word) => {
      if (word.toLocaleLowerCase() !== search.trim().toLocaleLowerCase()) return word;
      count++;
      return replacement.trim();
    });
    if (!count) throw new Error("That word does not appear in the complaint.");
    return updated;
  },
  6: ([value]) => {
    const spaces = (value.match(/ /g) ?? []).length;
    const symbols = (value.match(/[^\p{L}\p{M}\p{N}\s]/gu) ?? []).length;
    return "Words: " + words(value).length + " · Spaces: " + spaces + " · Special characters: " + symbols;
  },
  7: () => categories,
  8: () => "Second category: " + categories[1],
  9: () => {
    const issues = [ask("Enter reported issue 1 of 3"), ask("Enter reported issue 2 of 3"), ask("Enter reported issue 3 of 3")];
    return "Reported issues: " + issues.join(" · ") + "\nFinal issue: " + issues.at(-1);
  },
  10: ([index]) => categories[index] + " is at index " + categories.indexOf(categories[index]) + ".",
  11: () => charges.map((charge, index) => categories[index] + ": " + euros(charge) + " → " + euros(charge * 1.10)),
  12: () => [...charges].sort((a, b) => a - b).map(euros),
  13: ([index]) => categoryListAfterSplice(index),
  14: ([index, replacement]) => categoryListAfterSplice(index, replacement.trim()),
  15: ([a, b, op]) => "Result: " + calculate(Number(a), Number(b), Number(op)),
  16: (indices) => "Combined service cost: " + euros(totalServiceCost(...indices.map((index) => charges[index]))),
  17: ([charge, rate]) => {
    if (Number(charge) < 0 || Number(rate) < 0) throw new Error("Enter a non-negative charge and tax percentage.");
    const tax = taxAmount(Number(charge), Number(rate));
    if (!Number.isFinite(tax)) throw new Error("The tax amount is too large.");
    return "Tax amount: " + euros(tax);
  },
  18: ([reference]) => {
    if (!digits(reference)) throw new Error("Enter a complaint reference containing only digits.");
    return reference + (isPalindrome(reference) ? " is a palindrome." : " is not a palindrome.");
  },
  19: (counts) => {
    const total = totalRequests(...counts.map(Number));
    if (!Number.isSafeInteger(total)) throw new Error("The total request count is too large.");
    return "Total requests: " + total;
  },
  20: () => {
    const reference = ask("Enter a 10-digit citizen reference");
    if (!/^\d{10}$/.test(reference)) throw new Error("The citizen reference must contain exactly 10 digits.");
    return "Valid citizen reference: " + reference;
  },
  21: () => {
    const a = ask("Enter the first value");
    const b = ask("Enter the second value");
    const numeric = (value) => /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) && Number.isFinite(Number(value));
    if (numeric(a) && numeric(b)) {
      return ["Add", "Subtract", "Multiply", "Divide"].map((operation, i) => {
        if (i === 3 && Number(b) === 0) return "Divide: undefined (division by zero)";
        return operation + ": " + calculate(Number(a), Number(b), i);
      }).join("\n");
    }
    if (!numeric(a) && !numeric(b)) return "Joined string: " + a + b;
    throw new Error("Enter two numbers or two strings.");
  },
  22: ([reference]) => {
    if (!digits(reference)) throw new Error("The request reference must contain digits only.");
    return "Valid request reference: " + reference;
  },
  23: ([age]) => {
    checkAdult(Number(age));
    return "Eligible to register.";
  },
  24: ([name, age, email, mobile, category, complaint, date]) => {
    checkAdult(Number(age));
    checkPhone(mobile.trim());
    records.push({ name: name.trim(), age: Number(age), email: email.trim(), mobile: mobile.trim(), category: categories[category], complaint: complaint.trim(), date });
    showRecords();
    output(26, "Success! Your service request was submitted.");
    return "Request submitted. View the complaint in task 25.";
  },
  27: ([name, age, city, contactNumber]) => {
    checkPhone(contactNumber.trim());
    const citizen = { name: name.trim(), age: Number(age), city: city.trim(), contactNumber: contactNumber.trim() };
    return "Name: " + citizen.name + "\nAge: " + citizen.age + "\nCity: " + citizen.city + "\nContact number: " + citizen.contactNumber;
  }
};

document.querySelectorAll("form[data-task]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const task = Number(form.dataset.task);
    try {
      const fields = [...form.querySelectorAll("input, select, textarea")];
      const invalid = fields.find((field) => !field.validity.valid || !field.value.trim());
      if (invalid) {
        const label = invalid.labels[0].textContent;
        const message = invalid.validity.typeMismatch ? "Enter a valid email address." :
          invalid.validity.badInput || invalid.validity.stepMismatch || invalid.validity.rangeUnderflow ?
          "Enter a valid value for " + label.toLowerCase() + "." : "Complete the " + label.toLowerCase() + " field.";
        invalid.focus();
        throw new Error(message);
      }
      output(task, tasks[task](fields.map((field) => field.value)));
    } catch (error) {
      output(task, error.message, true);
    }
  });
});

byId("refresh-table").addEventListener("click", showRecords);
byId("request-form").addEventListener("reset", () => {
  records.length = 0;
  showRecords();
  output(24, "Form cleared.");
  output(26, "Reset complete. All displayed submissions were cleared.");
});

byId("show-cards").addEventListener("click", () => {
  const cards = sampleRequests.map((request) => {
    const card = document.createElement("article");
    card.className = "sample-card";
    const title = document.createElement("h4");
    title.textContent = request.description;
    card.append(title);
    [request.category, "Request " + request.id + " · " + request.date, request.status].forEach((line) => {
      const detail = document.createElement("p");
      detail.textContent = line;
      card.append(detail);
    });
    return card;
  });
  byId("request-cards").replaceChildren(...cards);
  output(28, cards.length + " sample requests displayed.");
});

let startTime = null;
let elapsed = 0;
let intervalId = null;

function drawTimer(state) {
  const total = Math.floor((elapsed + (startTime === null ? 0 : performance.now() - startTime)) / 1000);
  const clock = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
    .map((part) => String(part).padStart(2, "0")).join(":");
  const display = clock + " · " + state;
  if (byId("out-29").textContent !== display) output(29, display);
}

byId("timer-start").addEventListener("click", () => {
  if (startTime !== null) return;
  startTime = performance.now();
  intervalId = setInterval(() => drawTimer("Running"), 200);
  drawTimer("Running");
});
byId("timer-pause").addEventListener("click", () => {
  if (startTime === null) return;
  elapsed += performance.now() - startTime;
  clearInterval(intervalId);
  startTime = null;
  drawTimer("Paused");
});
byId("timer-reset").addEventListener("click", () => {
  clearInterval(intervalId);
  startTime = null;
  elapsed = 0;
  drawTimer("Ready");
});

function clearResult() {
  byId("card-result").textContent = "";
  output(30, "The service card result was cleared.");
}
byId("clear-card").addEventListener("dblclick", clearResult);
byId("clear-result").addEventListener("click", clearResult);
byId("restore-result").addEventListener("click", () => {
  byId("card-result").textContent = "Result: Inspection scheduled.";
  output(30, "The sample result was restored.");
});

