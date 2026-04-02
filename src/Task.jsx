import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from './tasksSlice';

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [desc, setDesc] = useState(task.description);

  const handleToggle = () => dispatch(toggleTask(task.id));

  const handleEdit = (e) => {
    e.preventDefault();
    dispatch(editTask({ id: task.id, description: desc }));
    setIsEditing(false);
  };

  return (
    <li style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>
      {isEditing ? (
        <form onSubmit={handleEdit} style={{ display: 'inline' }}>
          <input value={desc} onChange={e => setDesc(e.target.value)} />
          <button type="submit">Save</button>
        </form>
      ) : (
        <>
          <span>{task.description}</span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
      <button onClick={handleToggle}>{task.isDone ? 'Undo' : 'Done'}</button>
    </li>
  );
}

export default Task;
