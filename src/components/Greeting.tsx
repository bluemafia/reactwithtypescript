import React from "react";

// Step 1: Define a props interface
interface GreetingProps {
  name: string;
}

// Step 2: Annotate the functional component with React.FC<Props>
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 3: TypeScript now knows 'name' is a string
  return <div>Hello, {name}!</div>;
};

export default Greeting;
