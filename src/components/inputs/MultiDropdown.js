import React, {
  useState,
  forwardRef,
  useImperativeHandle,
  useEffect,
} from "react";
import RNPickerSelect from "react-native-picker-select";
import { StyleSheet, View, Text } from "react-native";
import { TouchableOpacity } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";

const _MultiDropdown = forwardRef(
  (
    { placeholder, title, required, defaultValue, styles, options, ...props },
    ref
  ) => {
    const [selectedValues, setSelectedValues] = useState(defaultValue ?? []);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
      setSelectedValues(defaultValue ?? []);
    }, [defaultValue]);

    const handleChange = (value) => {
      if (value && !selectedValues.includes(value)) {
        setSelectedValues((prevData) => [...prevData, value]);
      }
    };

    const handleRemove = (value) => {
      setSelectedValues((prevData) =>
        prevData.filter((item) => item !== value)
      );
    };

    const getItems = () =>
      options
        .filter((option) => !selectedValues.includes(option))
        .map((option) => ({ label: option, value: option }));

    useImperativeHandle(ref, () => ({
      getValue() {
        return selectedValues;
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
          value={null}
          placeholder={{ label: placeholder, value: null }}
          style={{ ...pickerStyles, ...styles?.picker }}
          items={getItems()}
          {...props}
        />

        <View style={defaultStyle.options}>
          {selectedValues.map((option, i) => (
            <Option
              key={i}
              option={option}
              onRemove={handleRemove}
              styles={styles?.option}
            />
          ))}
        </View>
        {errorMessage && <Text style={styles?.error}>{errorMessage}</Text>}
      </View>
    );
  }
);

const MultiDropdown = (option, index, setRef) => (
  <_MultiDropdown key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default MultiDropdown;

const Option = ({ option, styles, onRemove }) => {
  return (
    <TouchableOpacity
      onPress={() => onRemove?.(option)}
      style={[defaultStyle.option.container, styles?.container]}
    >
      <View style={defaultStyle.label}>
        <Text style={[defaultStyle.option.label, styles?.label]}>{option}</Text>
        <AntDesign name="close" size={14} color="black" />
      </View>
    </TouchableOpacity>
  );
};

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
    gap: 10,
    alignItems: "center",
    alignSelf: "stretch",
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "stretch",
    alignItems: "flex-start",
    gap: 10,
    marginTop: 10,
  },
  option: {
    container: {
      flexDirection: "row",
      alignItems: "center",
      padding: 5,
      paddingHorizontal: 10,
      backgroundColor: "#E0E0E0",
      borderRadius: 15,
    },
    label: {
      marginRight: 10,
      fontSize: 14,
    },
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
