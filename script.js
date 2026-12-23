// ===== Part 1: Objects & Constructors =====

// Task 1: Profile Card
const student = {
  name: "Ali",
  course: "JavaScript",
  city: "Karachi",
};

console.log(student.name, student.course, student.city);          // dot
console.log(student["name"], student["course"], student["city"]); // bracket

// Task 2: Simple Method
student.greet = function () {
  return "Hi, I am " + this.name;
};
console.log(student.greet());

// Task 3: Constructor
function Book(title, author) {
  this.title = title;
  this.author = author;
}

const book1 = new Book("Eloquent JavaScript", "Marijn");
const book2 = new Book("You Don't Know JS", "Kyle");
console.log(book1, book2);

// Task 4: Edit, Add, Delete
book1.author = "Marijn Haverbeke"; // update
book1.pages = 472;                 // add
console.log("Updated:", book1.author, book1.pages);

delete book1.pages;                // delete
console.log("pages" in book1);     // false

// ===== Part 2: Safe Check =====

// Task 5: Crash se bachao
const phone = {
  brand: "Infinix",
  ring() {
    return "Ring!";
  },
};

if ("battery" in phone) {
  console.log("Battery:", phone.battery);
} else {
  console.log("Battery property nahi hai");
}

if (typeof phone.ring === "function") {
  console.log(phone.ring());
}

// ===== Part 3: Browser Control =====

const output = document.getElementById("output");

// Task 6: URL Reader
document.getElementById("urlBtn").addEventListener("click", function () {
  output.innerText = "href: " + location.href + "\npathname: " + location.pathname;
});

// Task 7: Reload
document.getElementById("reloadBtn").addEventListener("click", function () {
  location.reload();
});

// Task 7: Redirect (button JS se bana rahe hain, starter HTML mein nahi hai)
const exampleBtn = document.createElement("button");
exampleBtn.textContent = "Go to Example";
document.body.insertBefore(exampleBtn, output);
exampleBtn.addEventListener("click", function () {
  location.assign("https://example.com");
});

// Task 8: Back
document.getElementById("backBtn").addEventListener("click", function () {
  history.back();
});

// Task 9: Popup Note
document.getElementById("noteBtn").addEventListener("click", function () {
  const popup = window.open("", "", "width=360,height=220");

  if (!popup) {
    console.log("Popup blocked");
    return;
  }

  popup.document.write("<h3>Batch 24 Note</h3>");
  popup.document.close();
});