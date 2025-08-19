(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TodoApp = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  class InMemoryStorage {
    constructor() { this._data = {}; }
    getItem(key) { return Object.prototype.hasOwnProperty.call(this._data, key) ? this._data[key] : null; }
    setItem(key, value) { this._data[key] = String(value); }
    removeItem(key) { delete this._data[key]; }
    clear() { this._data = {}; }
  }

  class TodoApp {
    constructor({ storage, storageKey = 'todo_tasks' } = {}) {
      this.storageKey = storageKey;
      if (storage) {
        this.storage = storage;
      } else if (typeof window !== 'undefined' && window.localStorage) {
        this.storage = window.localStorage;
      } else {
        this.storage = new InMemoryStorage();
      }
      this.tasks = [];
      this._load();
    }

    _save() {
      this.storage.setItem(this.storageKey, JSON.stringify(this.tasks));
    }

    _load() {
      const raw = this.storage.getItem(this.storageKey);
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            this.tasks = parsed.map(t => ({ id: String(t.id), text: String(t.text), completed: !!t.completed }));
          }
        } catch (_) {
          this.tasks = [];
        }
      }
    }

    _nextId() {
      const now = Date.now().toString(36);
      const rand = Math.random().toString(36).slice(2, 6);
      return `${now}-${rand}`;
    }

    getTasks() { return this.tasks.slice(); }

    addTask(text) {
      const trimmed = String(text || '').trim();
      if (!trimmed) return null;
      const task = { id: this._nextId(), text: trimmed, completed: false };
      this.tasks.push(task);
      this._save();
      return task;
    }

    removeTask(id) {
      const before = this.tasks.length;
      this.tasks = this.tasks.filter(t => t.id !== id);
      const changed = this.tasks.length !== before;
      if (changed) this._save();
      return changed;
    }

    toggleTask(id) {
      const t = this.tasks.find(x => x.id === id);
      if (!t) return false;
      t.completed = !t.completed;
      this._save();
      return true;
    }

    clearCompleted() {
      const before = this.tasks.length;
      this.tasks = this.tasks.filter(t => !t.completed);
      const changed = this.tasks.length !== before;
      if (changed) this._save();
      return changed;
    }
  }

  return TodoApp;
});
