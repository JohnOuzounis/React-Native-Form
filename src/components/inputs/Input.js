import React, { useState, forwardRef, useImperativeHandle } from "react";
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

const _Input = forwardRef(
  ({ label, styles, required, defaultValue, ...props }, ref) => {
    const [value, setValue] = useState(defaultValue);
    const [errorMessage, setErrorMessage] = useState(null);

    const handleChange = (text) => {
      setValue(text);
    };

    useImperativeHandle(ref, () => ({
      getValue() {
        return value;
      },
      setError(message) {
        setErrorMessage(message);
      },
    }));

    return (
      <View style={defaultStyle.container}>
        <View style={defaultStyle.label}>
          {label && <Text style={styles?.label}>{label}</Text>}
          {required && <Text style={styles?.label}>*</Text>}
        </View>

        <TextInput
          value={value}
          onChangeText={handleChange}
          autoCorrect={false}
          defaultValue={defaultValue}
          style={[defaultStyle.input, styles?.input]}
          {...props}
        />
        {errorMessage && <Text style={styles?.error}>{errorMessage}</Text>}
      </View>
    );
  }
);

const Input = (option, index, setRef) => (
  <_Input key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default Input;
