(function(){
  function qs(sel){return document.querySelector(sel)}
  const app = new (typeof TodoApp !== 'undefined' ? TodoApp : require('../public/todo'))();
  const form = qs('#new-task-form');
  const input = qs('#new-task-input');
  const list = qs('#task-list');
  const clearBtn = qs('#clear-completed');

  function render(){
    list.innerHTML='';
    app.getTasks().forEach(t=>{
      const li=document.createElement('li');
      const cb=document.createElement('input');
      cb.type='checkbox';
      cb.checked=t.completed;
      cb.addEventListener('change',()=>{app.toggleTask(t.id);render();});
      const span=document.createElement('span');
      span.textContent=t.text;
      if(t.completed) span.className='done';
      const del=document.createElement('button');
      del.textContent='Delete';
      del.addEventListener('click',()=>{app.removeTask(t.id);render();});
      li.appendChild(cb);li.appendChild(span);li.appendChild(del);
      list.appendChild(li);
    });
  }

  form.addEventListener('submit',e=>{e.preventDefault(); if(app.addTask(input.value)){ input.value=''; } render();});
  clearBtn.addEventListener('click',()=>{app.clearCompleted();render();});
  render();
})();
