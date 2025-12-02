(function(){
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');
  const STORAGE_KEY = 'simple_todos_v1';

  function loadTodos(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    }catch(e){
      console.error('Failed to load todos', e);
      return [];
    }
  }

  function saveTodos(todos){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function render(){
    const todos = loadTodos();
    list.innerHTML = '';
    todos.forEach((t, idx)=>{
      const li = document.createElement('li');
      li.className = 'todo-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = !!t.done;
      checkbox.addEventListener('change', ()=>{
        const all = loadTodos();
        all[idx].done = checkbox.checked;
        saveTodos(all);
        render();
      });

      const span = document.createElement('div');
      span.className = 'todo-text';
      span.textContent = t.text;
      if(t.done){ span.style.textDecoration = 'line-through'; span.style.opacity = '0.7'; }

      const del = document.createElement('button');
      del.className = 'btn';
      del.textContent = 'Delete';
      del.addEventListener('click', ()=>{
        const all = loadTodos();
        all.splice(idx,1);
        saveTodos(all);
        render();
      });

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const text = input.value && input.value.trim();
    if(!text) return;
    const todos = loadTodos();
    todos.push({text, done:false, created:Date.now()});
    saveTodos(todos);
    input.value = '';
    render();
  });

  // initial render
  render();
})();
