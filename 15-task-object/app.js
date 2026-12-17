const ToDoList = {
  tasks: [],
  createTask(title, priority, id) {
    const lastId = this.tasks.length ? Math.max(...this.tasks.map(task => task.id)) : 0;
    const task = {
      id: id ?? lastId + 1,
      title,
      priority,
    };
    this.tasks.push(task);
    return task;
  },
  deleteTask(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  },
  updateTask(id, newTitle, newPriority) {
    const task = this.tasks.find(task => task.id === id);
    if (!task) return null;
    if (newTitle !== undefined) task.title = newTitle;
    if (newPriority !== undefined) task.priority = newPriority;
    return task;
  },
  sortTasks(desc = false) {
    return [...this.tasks].sort((a, b) =>
      desc ? b.priority - a.priority : a.priority - b.priority
    );
  },
};

ToDoList.createTask('Помыть посуду', 1);
ToDoList.createTask('Вынести мусор', 3);
ToDoList.createTask('Погладить', 2);
console.log('все:', ToDoList.tasks);
console.log('по возрастанию:', ToDoList.sortTasks());
console.log('по убыванию:', ToDoList.sortTasks(true));
ToDoList.updateTask(2, 'Вынести мусор и бумагу', 5);
console.log('после обновления:', ToDoList.tasks);
ToDoList.deleteTask(1);
console.log('после удаления:', ToDoList.tasks);
console.log('следующий id:', ToDoList.createTask('Новая', 4));
