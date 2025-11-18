import React, { useState } from "react";

interface Props {
  name: string;
  age: number;
  isMarried: boolean;
}

const Person = ({ name, age, isMarried }: Props) => {
  const [showBio, setShowBio] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShowBio(e.target.value);
  };

  return (
    <div>
      <div>
        <p>Name: {name}</p>
        <p>Age: {age}</p>
        <p>He is {isMarried ? "married" : "not married"}.</p>
        <p>
          {name} Bio: {showBio ? showBio : "No bio available"}
        </p>
      </div>

      <input type="text" onChange={handleChange} />
    </div>
  );
};

export default Person;
