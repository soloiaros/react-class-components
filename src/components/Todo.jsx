import { Component } from "react";

export default class Todo extends Component {
    constructor(props) {
        super(props);

        this.state = {
            text: props.text,
        }

        this.composeInDisplayState = this.composeInDisplayState.bind(this);
        this.composeInEditState = this.composeInEditState.bind(this);
        this.handleValueChange = this.handleValueChange.bind(this);
    }

    composeInDisplayState() {
        return (
            <div className="todo-container" aria-label="task">
                <p>{this.props.text}</p>
                <button onClick={() => this.props.onEdit(this.props.id)}>Edit</button>
                <button onClick={() => this.props.onDelete(this.props.id)}>Delete</button>
            </div>
        )
    }

    composeInEditState() {
        return (
            <div className="todo-container" aria-label="task">
                <input type="text" value={this.state.text} onChange={this.handleValueChange} />
                <button onClick={() => this.props.onResubmit(this.state.text, this.props.id)}>Resubmit</button>
                <button onClick={() => this.props.onDelete(this.props.id)}>Delete</button>
            </div>
        )
    }

    handleValueChange(e) {
        this.setState(state => ({
            ...state,
            text: e.target.value,
        }))
    }

    render() {
        if (this.props.editModeOn) {
            return this.composeInEditState();
        } else {
            return this.composeInDisplayState();
        }
    }
}