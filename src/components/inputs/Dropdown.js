import React, {
  useState,
  forwardRef,
  useImperativeHandle,
  useEffect,
} from "react";
import RNPickerSelect from "react-native-picker-select";
import { StyleSheet, View, Text } from "react-native";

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

const pickerStyles = StyleSheet.create({
  inputAndroid: {
    alignSelf: "stretch",
    backgroundColor: "white",
    padding: 10,
    borderWidth: 2,
    borderColor: "#000000",
    borderRadius: 10,
  },
});

const _Dropdown = forwardRef(
  (
    { placeholder, title, required, styles, defaultValue, options, ...props },
    ref
  ) => {
    const [selectedValue, setSelectedValue] = useState(defaultValue ?? null);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
      setSelectedValue(defaultValue ?? null);
    }, [defaultValue]);

    const handleChange = (text) => {
      setSelectedValue(text);
    };

    const getItems = () =>
      options.map((option) => ({ label: option, value: option }));

    useImperativeHandle(ref, () => ({
      getValue() {
        return selectedValue;
      },
      setError(message) {
        setErrorMessage(message);
      },
    }));

    return (
      <View style={defaultStyle.container}>
        <View style={defaultStyle.label}>
          {title && <Text style={styles?.title}>{title}</Text>}
          {required && <Text style={styles?.title}>*</Text>}
        </View>

        <RNPickerSelect
          onValueChange={handleChange}
          value={selectedValue}
          placeholder={{ label: placeholder, value: null }}
          style={{ ...pickerStyles, ...styles?.picker }}
          items={getItems()}
          {...props}
        />
        {errorMessage && <Text style={styles?.error}>{errorMessage}</Text>}
      </View>
    );
  }
);

const Dropdown = (option, index, setRef) => (
  <_Dropdown key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default Dropdown;
