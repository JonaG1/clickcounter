import {Component} from 'react'
import './index.css'

class ClickCounter extends Component {
  state = {count: 0}

  onIncrement = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="bg_container">
        <div className="content">
          <h1>
            The Button has been clicked <span> {count} </span> times
          </h1>
          <p>Click the button to increase the count!</p>
          <button onClick={this.onIncrement} alt="click">
            Click Me!
          </button>
        </div>
      </div>
    )
  }
}

export default ClickCounter