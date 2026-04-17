// Elementos do DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Array para armazenar tarefas
let tasks = [];

// Evento para adicionar tarefa ao clicar no botão
addBtn.addEventListener('click', addTask);

// Evento para adicionar tarefa ao pressionar Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Função para adicionar tarefa
function addTask() {
    const taskText = taskInput.value.trim();

    // Validar se o campo não está vazio
    if (taskText === '') {
        alert('Por favor, digite uma tarefa!');
        return;
    }

    // Criar objeto da tarefa
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Adicionar tarefa ao array
    tasks.push(task);

    // Limpar input
    taskInput.value = '';
    taskInput.focus();

    // Renderizar lista
    renderTasks();
}

// Função para renderizar tarefas no DOM
function renderTasks() {
    // Limpar lista
    taskList.innerHTML = '';

    // Se não houver tarefas, mostrar mensagem
    if (tasks.length === 0) {
        taskList.innerHTML = '<div class="empty-message">Nenhuma tarefa cadastrada. Adicione uma para começar!</div>';
        return;
    }

    // Criar elemento para cada tarefa
    tasks.forEach((task) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <input 
                type="checkbox" 
                ${task.completed ? 'checked' : ''} 
                onchange="toggleTask(${task.id})"
            >
            <span class="task-text">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Deletar</button>
        `;

        taskList.appendChild(li);
    });
}

// Função para marcar tarefa como concluída
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    }
}

// Função para deletar tarefa
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}

// Renderizar tarefas ao carregar a página
renderTasks();
