// Import React
import React from 'react';

// 1. Define the props type
interface GreetingProps {
  name: string; // name must be a string
}

// 2. Define the functional component with props type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>; // TypeScript ensures 'name' is always a string
};

// 3. Export the component
export default Greeting;
