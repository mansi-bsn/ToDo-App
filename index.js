const express = require('express');
const ejs = require('ejs');
const app = express()
const bodyParse = require('body-parser');

app.set('view engine', 'ejs');
app.use(bodyParse.urlencoded({ extended: true }))

let todos = [];

app.get('/', (req, res) => {
    console.log("home page------")
    let filter = req.query.filter || 'all';
    let newTodo = todos;

    if (filter === 'pending'){
        newTodo = todos.filter(todo => !todo.status);
    }else if (filter === 'completed'){
        newTodo = todos.filter(todo => todo.status);
    }
    res.render('form', {todos: newTodo, filter});
})

app.get('/ToDo', (req, res) => {
    console.log("ToDo App>>>>>>>")
    res.render('ToDo')
})

app.post('/ToDo', (req, res) => {
    console.log("ToDO Task...")
    let task = {
        id: Math.floor(Math.random()*1000),
        task: req.body.todo,
        status: false
    }
    todos.push(task);
    console.log("Task::::::: ", task);
    console.log("All tasks///////", todos);
    res.redirect('/');
})

app.get('/editTask/:id', (req, res) => {
    let tid = parseInt(req.params.id);
    let singleTodo = todos.find((todo) => todo.id === tid);
    res.render('editTask', {singleTodo});
})

app.post('/editTask', (req, res) => {
    let id = parseInt(req.body.id);
    let updatedTask = req.body.todo;

    let index = todos.findIndex(todo => todo.id === id);
    if (index !== -1) {
        todos[index].task = updatedTask;
    }

    res.redirect('/');
});


app.post('/updateTask/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedTask = req.body.todo;

    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.task = updatedTask;
    }
    res.redirect('/');
});

app.post('/toggleStatus/:id', (req, res) => {
    let todoStatus = todos.find((todo) => todo.id == parseInt(req.params.id));
    if (todoStatus){
        todoStatus.status = !todoStatus.status;
    }
    res.redirect('/');
})

app.get('/deleteTask/:id', (req, res) => {
    let newTodo = todos.filter((todo) => todo.id != req.params.id);
    todos = newTodo;
    res.redirect('/');
})

app.listen(3000, () => {
    console.log("app is running on port 3000.")
})


