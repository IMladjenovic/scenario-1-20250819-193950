const TodoApp = require('../public/todo');

describe('TodoApp core', () => {
  function makeApp(){
    const storage = { data:{}, getItem(k){return this.data[k]||null}, setItem(k,v){this.data[k]=String(v)}, removeItem(k){delete this.data[k]}, clear(){this.data={}} };
    return new TodoApp({ storage });
  }

  test('adds tasks and trims text', () => {
    const app = makeApp();
    const t1 = app.addTask('  Buy milk  ');
    expect(t1).not.toBeNull();
    expect(t1.text).toBe('Buy milk');
    expect(app.getTasks().length).toBe(1);
  });

  test('ignores empty tasks', () => {
    const app = makeApp();
    expect(app.addTask('   ')).toBeNull();
    expect(app.getTasks().length).toBe(0);
  });

  test('toggle and remove', () => {
    const app = makeApp();
    const t = app.addTask('Test');
    expect(app.toggleTask(t.id)).toBe(true);
    expect(app.getTasks()[0].completed).toBe(true);
    expect(app.removeTask(t.id)).toBe(true);
    expect(app.getTasks().length).toBe(0);
  });

  test('persists to storage', () => {
    const app1 = makeApp();
    const t = app1.addTask('Persist me');
    const storage = app1.storage;
    const app2 = new TodoApp({ storage });
    expect(app2.getTasks().length).toBe(1);
    expect(app2.getTasks()[0].text).toBe('Persist me');
    expect(app2.getTasks()[0].id).toBe(t.id);
  });
});
