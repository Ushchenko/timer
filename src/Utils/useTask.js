import { useState } from "react";
import { sortMethods } from "./TaskSort";
import {
  toggleTaskChecked,
  updateTaskText,
  createTaskLayer,
  sortTasks,
} from "./TaskUtils";

export function useTasks(initialLayers) {
  const [tasksLayer, setTasksLayer] = useState(initialLayers);

  const handleSetTaskIsChecked = (layerId, taskId) => {
    setTasksLayer((prev) => toggleTaskChecked(prev, layerId, taskId));
  };

  const handleUpdateTaskText = (layerId, taskId, newText) => {
    setTasksLayer((prev) => updateTaskText(prev, layerId, taskId, newText));
  };

  const handleCreateTaskLayer = (task) => {
    setTasksLayer((prev) => createTaskLayer(prev, task.title));
  };

  const handleSort = (sortType, layerId) => {
    setTasksLayer((prev) => sortTasks(prev, layerId, sortMethods[sortType]));
  };

  return {
    tasksLayer,
    setTasksLayer,
    handleSetTaskIsChecked,
    handleUpdateTaskText,
    handleCreateTaskLayer,
    handleSort,
  };
}
