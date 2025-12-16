import React, { useState } from "react";
import { useTasks } from "../../context/useTasks";
import type { Task } from "../../context/types";
import { TaskItem } from "../../components/TaskItem/TaskItem";
import { Input } from "../../components/Input/Input";
import { Button } from "../../components/Button/Button";
import styles from "./Dashboard.module.css";
import { FaPlus, FaClipboardList } from "react-icons/fa";

export const Dashboard: React.FC = () => {
  const { tasks, addTask, deleteTask, toggleTask, editTask } = useTasks();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTask) {
      editTask(editingTask.id, { title, description });
      setEditingTask(null);
    } else {
      addTask(title, description);
    }

    setTitle("");
    setDescription("");
  };

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setTitle("");
    setDescription("");
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.isCompleted === b.isCompleted) {
      return b.createdAt - a.createdAt;
    }
    return a.isCompleted ? 1 : -1;
  });

  const completedCount = tasks.filter((t) => t.isCompleted).length;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>My Tasks</h1>
          <p className={styles.stats}>
            {completedCount} of {tasks.length} completed
          </p>
        </div>
      </header>

      <div className={styles.formCard}>
        <h2 className={styles.formTitle}>
          {editingTask ? "Edit Task" : "Add New Task"}
        </h2>
        <form onSubmit={handleSubmit} className={styles.formRow}>
          <div style={{ flex: 2 }}>
            <Input
              placeholder="Task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div style={{ flex: 3 }}>
            <Input
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={!title.trim()}>
            {editingTask ? (
              "Update"
            ) : (
              <>
                <FaPlus /> Add
              </>
            )}
          </Button>
          {editingTask && (
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancelEdit}
            >
              Cancel
            </Button>
          )}
        </form>
      </div>

      <div className={styles.taskList}>
        {sortedTasks.length > 0 ? (
          sortedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => {
                handleCancelEdit();
                toggleTask(task.id);
              }}
              onDelete={() => {
                handleCancelEdit();
                deleteTask(task.id);
              }}
              onEdit={handleEditClick}
            />
          ))
        ) : (
          <div className={styles.emptyState}>
            <FaClipboardList
              size={48}
              style={{ marginBottom: "1rem", opacity: 0.5 }}
            />
            <p>No tasks yet. Add one above to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};
