import React from 'react';
import ClassInput from './components/ClassInput';
import './style.css';

export default class App extends React.Component {
  constructor() {
    super();
  }

  render () {
    return (
      <>        
        <ClassInput name="Class based component!" />
      </>
    )
  }
}
