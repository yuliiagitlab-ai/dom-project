// DOM Manipulation Example

// Create a new <p> element
const paragraph = document.createElement("p");

// Add text to the paragraph
paragraph.textContent = `Ce paragraphe a été créé dynamiquement avec JavaScript en utilisant 'createElement' et ajouté au DOM avec 'appendChild'.  
  Il n’existait pas dans le HTML initial.`;

// Select the container
const container = document.getElementById("container");

// Append the element to the DOM
container.appendChild(paragraph);

// Example using innerHTML (less safe)
const anotherContainer = document.getElementById("another-container");

if (anotherContainer) {
  anotherContainer.innerHTML += "<p>Paragraph added using innerHTML</p>";
}