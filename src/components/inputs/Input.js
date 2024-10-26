import React, {
  useState,
  forwardRef,
  useImperativeHandle,
  useEffect,
} from "react";
import { StyleSheet, TextInput, View, Text } from "react-native";

const defaultStyle = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    alignSelf: "stretch",
    padding: 0,
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    gap: 10,
  },
  input: {
    alignSelf: "stretch",
    backgroundColor: "white",
    padding: 10,
    borderWidth: 2,
    borderColor: "#000000",
    borderRadius: 10,
  },
});

const handlers = {
  default: (text) => text,
  numeric: (number) => Number(number),
};

const _Input = forwardRef(
  ({ title, styles, required, defaultValue, type, ...props }, ref) => {
    const [value, setValue] = useState(String(defaultValue ?? ""));
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
      setValue(String(defaultValue ?? ""));
    }, [defaultValue]);

    const handleChange = (text) => {
      setValue(String(text));
    };

    useImperativeHandle(ref, () => ({
      getValue() {
        return handlers[type](value);
      },
      setError(message) {
        setErrorMessage(message);
      },
    }));

    return (
      <View style={defaultStyle.container}>
        <View style={defaultStyle.label}>
          {title && <Text style={styles?.label}>{title}</Text>}
          {required && <Text style={styles?.label}>*</Text>}
        </View>

        <TextInput
          value={value}
          onChangeText={handleChange}
          autoCorrect={false}
          style={[defaultStyle.input, styles?.input]}
          keyboardType={type}
          {...props}
        />
        {errorMessage && <Text style={styles?.error}>{errorMessage}</Text>}
      </View>
    );
  }
);

const Input = (option, index, setRef, type = "default") => (
  <_Input
    key={index}
    ref={(el) => setRef(option, el)}
    {...option}
    type={type}
  />
);

export default Input;
