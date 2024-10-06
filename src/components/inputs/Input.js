import React, { useState, forwardRef, useImperativeHandle } from "react";
import { TextInput } from "react-native";

const _Input = forwardRef(({ defaultValue = "", ...props }, ref) => {
  const [value, setValue] = useState(defaultValue);

  const handleChange = (text) => {
    setValue(text);
  };

  useImperativeHandle(ref, () => ({
    getValue() {
      return value;
    },
  }));

  return (
    <TextInput
      value={value}
      onChangeText={handleChange}
      autoCorrect={false}
      {...props}
    />
  );
});

const Input = (option, index, setRef) => (
  <_Input key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default Input;
