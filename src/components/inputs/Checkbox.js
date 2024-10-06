import React, { forwardRef, useImperativeHandle, useState } from "react";
import CheckBox from "expo-checkbox";

const __Checkbox = forwardRef(({ props }, ref) => {
  const [checked, setChecked] = useState(false);

  useImperativeHandle(ref, () => ({
    getValue() {
      return checked;
    },
    setValue(value) {
      setChecked(value);
    },
  }));

  return (
    <CheckBox
      value={checked}
      onValueChange={(value) => setChecked(value)}
      {...props}
    />
  );
});

const _Checkbox = (option, index, setRef) => (
  <__Checkbox key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default _Checkbox;
