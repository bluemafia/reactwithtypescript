import { Component } from "react";

// Step 1: Define state interface
interface CounterState {
  count: number;
}

// Step 2: Define props interface (empty in this case)
interface CounterProps {}

// Step 3: Extend Component with Props and State types
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Initialize state with type safety
  state: CounterState = {
    count: 0,
  };

  // Step 5: Define increment method
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
