import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import AddTask from './AddTask';
import ListTask from './ListTask';

function App() {
  return (
    <Provider store={store}>
      <div style={{ maxWidth: 400, margin: '40px auto', padding: 20, border: '1px solid #ccc', borderRadius: 8 }}>
        <h2>Redux ToDo App</h2>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;
