const newTask  = {
    tasks: [{ 
id: 1, 
name: 'тест', 
description: 'описание',
order: 0
}]
}

const ExtentedToDoList = {
  tasks: [],
  createTask(taskData) {
    const lastId = this.tasks.length ? Math.max(...this.tasks.map(t => t.id)) : 0;
    const task = { id: lastId + 1, ...taskData };
    this.tasks.push(task);
    return task;
  },
  deleteTask(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  },
  updateTask(id, changes) {
    const task = this.tasks.find(t => t.id === id);
    return task ? Object.assign(task, changes) : null;
  },
  sortTasks(field = 'priority', desc = false) {
    return [...this.tasks].sort((a, b) => 
    desc ? b[field] - a[field] : a[field] - b[field]);
  }
};

ExtentedToDoList.createTask({ title: 'Помыть посуду', priority: 1, description: 'Сделать это до четверга' });
console.log('по убыванию:', ExtentedToDoList.sortTasks('priority', true));
ExtentedToDoList.updateTask(2, { title: 'Вынести мусор и бумагу', priority: 5 });

ExtentedToDoList.createTask.call(newTask, { name: 'Сделать жесть', description: 'Как можно скорее', order: 1 });
ExtentedToDoList.updateTask.call(newTask, 1, { name: 'Сходить на тренировку', description: 'До 18:00', order: 2 });


ExtentedToDoList.createTask.call(newTask,{id:4, title:'Сделать жесть',description: 'Сделать это до четверга', order: 1});
ExtentedToDoList.updateTask.call(newTask, {id:1,title:'Сходить на тренировку',description:'До 18:00',order: 2});
console.log('отсортировано:', ExtentedToDoList.sortTasks.call(newTask, 'order'))
ExtentedToDoList.deleteTask.call(newTask, 1);
console.log(newTask.tasks);
