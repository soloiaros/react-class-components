import React, { Component } from "react";

export default class Count extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="todo-counter">
                <p>Todos on the list: {this.props.todosCount}</p>
            </div>
        )
    }
}