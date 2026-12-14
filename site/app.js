const input = document.getElementById('new-todo');
const list = document.getElementById('todo-list');

input.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;

  const text = input.value.trim();
  if (!text) return;

  addTodo(text);
  input.value = '';
});

function addTodo(text) {
  const item = document.createElement('li');
  item.setAttribute('data-testid', 'todo-item');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.setAttribute('role', 'checkbox');
  checkbox.addEventListener('change', () => {
    item.classList.toggle('completed', checkbox.checked);
  });

  const title = document.createElement('span');
  title.className = 'todo-title';
  title.setAttribute('data-testid', 'todo-title');
  title.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.textContent = '×';
  deleteButton.setAttribute('aria-label', 'Delete');
  deleteButton.addEventListener('click', () => item.remove());

  item.append(checkbox, title, deleteButton);
  list.appendChild(item);
}
