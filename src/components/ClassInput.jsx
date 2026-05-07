/* eslint-disable react/destructuring-assignment */
import Count from './Count';
import Todo from './Todo';
import React, { Component } from 'react';


class ClassInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: [{id: 0, text: 'Just some demo tasks', editModeOn: false}, {id: 1, text: 'As an example', editModeOn: false}],
      inputVal: '',
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.getSequentialId = this.getSequentialId.bind(this);
    this.handleEdit = this.handleEdit.bind(this);
    this.handleResubmit = this.handleResubmit.bind(this);
  }

  handleInputChange(e) {
    this.setState((state) => ({
      ...state,
      inputVal: e.target.value,
    }));
  }

  handleSubmit(e) {
    e.preventDefault();
    if (!!this.state.inputVal) {
      this.setState((state) => ({
        todos: state.todos.concat({id: this.getSequentialId(), text: state.inputVal}),
        inputVal: '',
      }));
    }
  }

  handleDelete(todoId) {
    this.setState((state) => ({
      ...state,
      todos: state.todos.filter(todo => todo.id !== todoId),
    }))
  }

  handleResubmit(newText, id) {
    this.setState(state => ({
      ...state,
      todos: state.todos.map(todo => todo.id === id ? {text: newText, id: id, editModeOn: false} : {...todo}),
    }))
  }

  handleEdit(id) {
    this.setState(state => ({
      ...state,
      todos: state.todos.map(todo => todo.id === id ? {...todo, editModeOn: true} : {...todo}),
    }))
  }

  getSequentialId() {
    const allIdsSorted = this.state.todos.map(todo => todo.id).sort((a, b) => a - b);
    let newId = 0;
    for (let iterId of allIdsSorted) {
      if (iterId > newId) return newId;
      newId += 1;
    }
    return newId;
  }

  render() {
    return (
      <section>
        {/* eslint-disable-next-line react/prop-types */}
        <h3>{this.props.name}</h3>
        <Count todosCount={this.state.todos.length} />
        {/* The input field to enter To-Do's */}
        <form onSubmit={this.handleSubmit}>
          {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>
        <h4>All the tasks!</h4>
        {/* The list of all the To-Do's, displayed */}
        <ul>
          {this.state.todos.map((todo) => (
            <li className="todo-wrapper" key={todo.id}>
              <Todo text={todo.text} id={todo.id} onResubmit={this.handleResubmit} onDelete={this.handleDelete} editModeOn={todo.editModeOn} onEdit={this.handleEdit} />
            </li>
          ))}
        </ul>
      </section>
    );
  }
}

export default ClassInput;
