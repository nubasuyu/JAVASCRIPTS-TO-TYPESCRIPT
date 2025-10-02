// Import React
import React, { Component } from 'react';
import { JSX } from 'react/jsx-runtime';

// 1. Define the state type
interface CounterState {
  count: number; // count must be a number
}

// 2. Since there are no props, we use an empty object {}
class Counter extends Component<{}, CounterState> {
  // 3. Initialize state with type safety
  state: CounterState = {
    count: 0
  };

  // 4. Define increment method, typed as void (no return)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // 5. Render method returns JSX.Element
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        {/* Button onClick calls the increment function */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// 6. Export the component
export default Counter;
