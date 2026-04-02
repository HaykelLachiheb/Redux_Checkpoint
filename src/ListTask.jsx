import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from './tasksSlice';

function ListTask() {
  const dispatch = useDispatch();
  const { list, filter } = useSelector(state => state.tasks);

  const filtered =
    filter === 'all' ? list :
    filter === 'done' ? list.filter(t => t.isDone) :
    list.filter(t => !t.isDone);

  return (
    <div>
      <div style={{ marginBottom: 10 }}>
        <button onClick={() => dispatch(setFilter('all'))} disabled={filter==='all'}>All</button>
        <button onClick={() => dispatch(setFilter('done'))} disabled={filter==='done'}>Done</button>
        <button onClick={() => dispatch(setFilter('not'))} disabled={filter==='not'}>Not Done</button>
      </div>
      <ul>
        {filtered.map(task => <Task key={task.id} task={task} />)}
      </ul>
    </div>
  );
}

export default ListTask;
