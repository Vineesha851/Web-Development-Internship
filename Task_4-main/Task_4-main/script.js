// Section Switching
function showSection(id) {
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.classList.add('hidden');
    sec.classList.remove('active');
  });
  document.getElementById(id).classList.remove('hidden');
  document.getElementById(id).classList.add('active');
}

// =========================
// To-Do App Functionality
// =========================

const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function loadTodos() {
  const todos = JSON.parse(localStorage.getItem('todos')) || [];
  todoList.innerHTML = '';
  todos.forEach((todo, i) => {
    const li = document.createElement('li');
    li.textContent = todo;
    li.onclick = () => removeTodo(i);
    todoList.appendChild(li);
  });
}

function addTodo() {
  const value = todoInput.value.trim();
  if (value) {
    const todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push(value);
    localStorage.setItem('todos', JSON.stringify(todos));
    todoInput.value = '';
    loadTodos();
  }
}

function removeTodo(index) {
  const todos = JSON.parse(localStorage.getItem('todos')) || [];
  todos.splice(index, 1);
  localStorage.setItem('todos', JSON.stringify(todos));
  loadTodos();
}

// Initialize To-Do List
loadTodos();


// =========================
// Product Listing Section
// =========================

const products = [
  { name: "JavaScript Book", category: "books", price: 30, rating: 4.5 },
  { name: "Laptop", category: "tech", price: 800, rating: 4.7 },
  { name: "Headphones", category: "tech", price: 100, rating: 4.2 },
  { name: "HTML Guide", category: "books", price: 20, rating: 4.0 },
];

function renderProducts(list) {
  const container = document.getElementById('product-list');
  container.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
      <h4>${p.name}</h4>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <p>Rating: ${p.rating}</p>
    `;
    container.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById('category-filter').value;
  const filtered = category === 'all'
    ? products
    : products.filter(p => p.category === category);
  renderProducts(filtered);
}

function sortProducts() {
  const sortBy = document.getElementById('sort-by').value;
  let sorted = [...products];

  if (sortBy === 'price') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(sorted);
}

// Initial product render
renderProducts(products);
