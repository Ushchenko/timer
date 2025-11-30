export function toggleTaskChecked(layers, layerId, taskId) {
  return layers.map(layer =>
    layer.id === layerId
      ? {
          ...layer,
          tasks: layer.tasks.map(t =>
            t.id === taskId ? { ...t, isChecked: !t.isChecked } : t
          ),
        }
      : layer
  );
}

export function updateTaskText(layers, layerId, taskId, newText) {
  return layers.map(layer =>
    layer.id === layerId
      ? {
          ...layer,
          tasks: layer.tasks.map(t =>
            t.id === taskId ? { ...t, text: newText } : t
          ),
        }
      : layer
  );
}

export function createTaskLayer(layers, title) {
  const newLayer = {
    id: Date.now(),
    title,
    tasks: [],
  };
  return [...layers, newLayer];
}

export function sortTasks(layers, layerId, compareFn) {
  return layers.map(layer =>
    layer.id === layerId
      ? { ...layer, tasks: [...layer.tasks].sort(compareFn) }
      : layer
  );
}