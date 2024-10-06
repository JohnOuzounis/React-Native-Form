import React, { useState, forwardRef, useImperativeHandle } from "react";
import RNPickerSelect from "react-native-picker-select";

const _Dropdown = forwardRef(({ placeholder, ...props }, ref) => {
  const [selectedValue, setSelectedValue] = useState(null);

  const handleChange = (text) => {
    setSelectedValue(text);
  };

  useImperativeHandle(ref, () => ({
    getValue() {
      return selectedValue;
    },
  }));

  return (
    <RNPickerSelect
      onValueChange={handleChange}
      value={selectedValue}
      placeholder={{ label: placeholder, value: null }}
      {...props}
    />
  );
});

const Dropdown = (option, index, setRef) => (
  <_Dropdown key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default Dropdown;
