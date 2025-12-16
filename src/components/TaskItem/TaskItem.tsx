import React from "react";
import type { Task } from "../../context/types";
import styles from "./TaskItem.module.css";
import { FaTrash, FaCheck, FaEdit } from "react-icons/fa";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onDelete,
  onEdit,
}) => {
  return (
    <div
      className={`${styles.card} ${task.isCompleted ? styles.completed : ""}`}
    >
      <button
        className={`${styles.iconButton} ${styles.check}`}
        onClick={() => onToggle(task.id)}
        aria-label="Toggle Complete"
      >
        <FaCheck />
      </button>

      <div className={`${styles.content} ${task.isCompleted ? styles.completedText : ""}`}>
        <h3 className={styles.title} title={task.title}>
          {task.title}
        </h3>
        <p className={styles.description} title={task.description}>
          {task.description}
        </p>
      </div>

      {task.isCompleted ? null : (
        <div className={styles.actions}>
          <button
            className={styles.iconButton}
            onClick={() => onEdit(task)}
            aria-label="Edit Task"
          >
            <FaEdit />
          </button>
          <button
            className={`${styles.iconButton} ${styles.delete}`}
            onClick={() => onDelete(task.id)}
            aria-label="Delete Task"
          >
            <FaTrash />
          </button>
        </div>
      )}
    </div>
  );
};
