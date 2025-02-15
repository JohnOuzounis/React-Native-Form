import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import CheckBox from "expo-checkbox";
import { View, Text, StyleSheet } from "react-native";

const defaultStyle = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    padding: 0,
    width: "100%",
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    gap: 10,
  },
});

const __Checkbox = forwardRef(
  ({ title, styles, defaultValue, ...props }, ref) => {
    const [checked, setChecked] = useState(!!defaultValue);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
      setChecked(!!defaultValue);
    }, [defaultValue]);

    useImperativeHandle(ref, () => ({
      getValue() {
        return checked;
      },
      setValue(value) {
        setChecked(value);
      },
      setError(message) {
        setErrorMessage(message);
      },
    }));

    return (
      <View style={defaultStyle.container}>
        <View style={defaultStyle.label}>
          {title && <Text style={styles?.title}>{title}</Text>}
          <CheckBox
            value={checked}
            onValueChange={(value) => setChecked(value)}
            style={styles?.check}
            {...props}
          />
        </View>
        {errorMessage && <Text style={styles?.error}>{errorMessage}</Text>}
      </View>
    );
  }
);

const _Checkbox = (option, index, setRef) => (
  <__Checkbox key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default _Checkbox;
