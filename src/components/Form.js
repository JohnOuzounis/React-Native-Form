import {
  forwardRef,
  useRef,
  useImperativeHandle,
  useState,
  useEffect,
} from "react";
import { View } from "react-native";

import Input from "./inputs/Input";
import Label from "./Label";
import Checkbox from "./inputs/Checkbox";
import Switch from "./inputs/Switch";
import Dropdown from "./inputs/Dropdown";
import Container from "./Container";
import MultiDropdown from "./inputs/MultiDropdown";

const map = {
  label: Label,
  text: Input,
  number: (option, index, setRef) => Input(option, index, setRef, "numeric"),
  checkbox: Checkbox,
  switch: Switch,
  select: Dropdown,
  multiselect: MultiDropdown,
  container: (option, index, setRef) => Container(map, option, index, setRef),
};

const Form = forwardRef(({ options, validators }, ref) => {
  const inputRefs = useRef({});
  const [inputOptions, setInputOptions] = useState([]);

  useImperativeHandle(ref, () => ({
    getFormData() {
      const formData = {};
      let hasError = false;

      Object.keys(inputRefs.current).forEach((name) => {
        const inputValue = inputRefs.current[name]?.getValue();
        const option = inputOptions.find((opt) => opt.name === name);

        formData[name] = inputValue;

        if (option && option.validators) {
          option.validators.forEach((validator) => {
            const errorMessage = validators[validator](inputValue);
            if (errorMessage) {
              inputRefs.current[name]?.setError(errorMessage);
              hasError = true;
            }
          });
        }
      });

      if (hasError) {
        throw new Error("Invalid Form");
      }
      return formData;
    },
  }));

  useEffect(() => {
    const filteredOptions = options?.filter(
      (option) => option.type && !!map[option.type]
    );
    setInputOptions(filteredOptions);
  }, [options]);

  return (
    <View>
      {inputOptions.map((option, index) => {
        const Component = map[option.type];
        return Component
          ? Component(option, index, (option, el) => {
              return (inputRefs.current[option.name] = el);
            })
          : null;
      })}
    </View>
  );
});

export default Form;
