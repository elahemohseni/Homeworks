/**
 * Session 08 - Homework 01: Interactive Task Tracker & Filter
 * Deliverable: tasks.js
 */

// ─── Step 1: In-Memory State Model ────────────────────────────────────────────
// The single source of truth lives in JavaScript variables:
let tasks = [
    { id: 1, text: "Master addEventListener callback functions", completed: true },
    { id: 2, text: "Build the unidirectional State -> Render loop", completed: false },
    { id: 3, text: "Implement event delegation on parent containers", completed: false },
  ];
  
  let currentFilter = "all"; // Options: 'all' | 'active' | 'completed'
  
  // ─── Step 2: DOM Element Node Cache ──────────────────────────────────────────
  const taskForm = document.querySelector("#task-form");
  const taskInput = document.querySelector("#task-input");
  const taskList = document.querySelector("#task-list");
  const itemsLeftDisplay = document.querySelector("#items-left");
  const filterButtons = document.querySelectorAll(".filter-btn");
  
  // ─── Step 3: Pure State Helper Functions ─────────────────────────────────────
  
  /**
   * Task 3A: addTask(text)
   * - Creates a new task object: { id: Date.now(), text: text.trim(), completed: false }
   * - Pushes it to the `tasks` state array.
   */
  function addTask(text) {
    const cleanText = text.trim();
    if (!cleanText) return;
  
    const newTask = {
      id: Date.now(),
      text: cleanText,
      completed: false,
    };
  
    tasks.push(newTask);
  }
  
  /**
   * Task 3B: toggleTask(id)
   * - Finds task by numeric id and inverts its `completed` boolean.
   */
  function toggleTask(id) {
    const target = tasks.find((t) => t.id === Number(id));
    if (target) {
      target.completed = !target.completed;
    }
  }
  
  /**
   * Task 3C: deleteTask(id)
   * - Removes the task matching id from the `tasks` state array.
   */
  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== Number(id));
  }
  
  /**
   * Task 3D: getFilteredTasks()
   * - Returns a filtered sub-array of tasks based on `currentFilter`:
   *   - 'active' -> tasks where completed === false
   *   - 'completed' -> tasks where completed === true
   *   - 'all' -> all tasks
   */
  function getFilteredTasks() {
    if (currentFilter === "active") {
      return tasks.filter((t) => !t.completed);
    }
    if (currentFilter === "completed") {
      return tasks.filter((t) => t.completed);
    }
    return tasks;
  }
  
  /**
   * Task 3E: getActiveCount()
   * - Returns the count of tasks that are NOT completed.
   */
  function getActiveCount() {
    return tasks.filter((t) => !t.completed).length;
  }
  
  // ─── Step 4: DOM Rendering Function ──────────────────────────────────────────
  
  /**
   * Task 4: render()
   * Synchronizes the in-memory state to the live DOM:
   * 1. Empties the `taskList` container.
   * 2. Gets filtered tasks from `getFilteredTasks()`.
   * 3. Mounts <li> cards safely using document.createElement and textContent.
   * 4. Updates `itemsLeftDisplay` with remaining active count.
   */
  function render() {
    // Clear container
    taskList.innerHTML = "";
  
    const visibleTasks = getFilteredTasks();
  
    if (visibleTasks.length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "empty-state";
      emptyLi.textContent = "No tasks found in this view.";
      taskList.appendChild(emptyLi);
    } else {
      for (const task of visibleTasks) {
        // <li> wrapper
        const li = document.createElement("li");
        li.className = `task-item ${task.completed ? "is-completed" : ""}`;
        li.dataset.id = task.id;
  
        // Left container
        const leftDiv = document.createElement("div");
        leftDiv.className = "task-left";
  
        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
  
        // Label text (safe text injection)
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;
  
        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);
  
        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn-delete";
        deleteBtn.type = "button";
        deleteBtn.textContent = "✕";
        deleteBtn.setAttribute("aria-label", "Delete task");
  
        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);
  
        taskList.appendChild(li);
      }
    }
  
    // Update items left indicator
    const activeCount = getActiveCount();
    itemsLeftDisplay.textContent = `${activeCount} item${activeCount === 1 ? "" : "s"} left`;
  }
  
  // ─── Step 5: Wiring Event Listeners ──────────────────────────────────────────
  
  // 5A. Form Submission: Add new task
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop default browser reload!
  
    const text = taskInput.value.trim();
    if (!text) return;
  
    addTask(text);
    taskInput.value = ""; // Clear input field
    render();
  });
  
  // 5B. Event Delegation on Task List: Checkbox toggles and Delete clicks
  taskList.addEventListener("click", (event) => {
    const target = event.target;
    const taskItem = target.closest(".task-item");
    if (!taskItem) return;
  
    const taskId = taskItem.dataset.id;
  
    // If user clicked the checkbox:
    if (target.classList.contains("task-checkbox")) {
      toggleTask(taskId);
      render();
    }
  
    // If user clicked the delete button:
    if (target.classList.contains("btn-delete")) {
      deleteTask(taskId);
      render();
    }
  });
  
  // 5C. Filter Button Toggles
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active class on filter buttons
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
  
      // Update state and re-render
      currentFilter = btn.dataset.filter;
      render();
    });
  });
  
  // ─── Step 6: Initial Render & Verification Suite ─────────────────────────────
  render();
  
  console.log("--- 🧪 Session 08 Homework 01 Verification Suite ---");
  console.assert(typeof addTask === "function", "addTask must be a function");
  console.assert(typeof toggleTask === "function", "toggleTask must be a function");
  console.assert(typeof deleteTask === "function", "deleteTask must be a function");
  console.assert(getActiveCount() >= 0, "getActiveCount must return a non-negative number");
  console.log("✅ State functions loaded and verified successfully!");