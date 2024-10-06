import { forwardRef, useRef, useImperativeHandle } from "react";
import { View } from "react-native";

import Input from "./inputs/Input";
import Label from "./Label";
import Checkbox from "./inputs/Checkbox";
import Switch from "./inputs/Switch";
import Dropdown from "./inputs/Dropdown";
import Container from "./Container";

const map = {
  label: Label,
  text: Input,
  checkbox: Checkbox,
  switch: Switch,
  dropdown: Dropdown,
  container: (option, index, setRef) => Container(map, option, index, setRef),
};

const Form = forwardRef(({ options }, ref) => {
  const inputRefs = useRef({});

  useImperativeHandle(ref, () => ({
    getFormData() {
      const formData = {};
      Object.keys(inputRefs.current).forEach((name) => {
        formData[name] = inputRefs.current[name]?.getValue();
      });
      return formData;
    },
  }));

  return (
    <View>
      {options.map((option, index) => {
        const Component = map[option.type];
        return Component
          ? Component(
              option,
              index,
              (option, el) => (inputRefs.current[option.name] = el)
            )
          : null;
      })}
    </View>
  );
});

export default Form;
