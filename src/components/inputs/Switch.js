import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";

const _Switch = forwardRef(({ styles = {}, title, defaultValue }, ref) => {
  const [isEnabled, setIsEnabled] = useState(!!defaultValue);
  const [errorMessage, setErrorMessage] = useState(null);

  const styleToApply = { ..._styles, ...styles };

  useEffect(() => {
    setIsEnabled(!!defaultValue);
  }, [defaultValue]);

  useImperativeHandle(ref, () => ({
    getValue() {
      return isEnabled;
    },
    setValue(value) {
      setIsEnabled(value);
    },
    setError(message) {
      setErrorMessage(message);
    },
  }));

  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  return (
    <View style={defaultStyle.container}>
      <View style={defaultStyle.label}>
        {title && <Text style={styles?.title}>{title}</Text>}

        <TouchableOpacity
          style={[
            styleToApply.switch,
            isEnabled ? styleToApply.switchOn : styleToApply.switchOff,
          ]}
          onPress={toggleSwitch}
        >
          <View
            style={[
              styleToApply.circle,
              isEnabled ? styleToApply.circleOn : styleToApply.circleOff,
            ]}
          />
        </TouchableOpacity>
      </View>
      {errorMessage && <Text style={styles?.error}>{errorMessage}</Text>}
    </View>
  );
});

const _styles = StyleSheet.create({
  switch: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#ccc",
    justifyContent: "center",
    padding: 5,
  },
  switchOn: {
    backgroundColor: "#4cd137",
  },
  switchOff: {
    backgroundColor: "#ccc",
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "white",
    position: "absolute",
  },
  circleOn: {
    right: 0,
  },
  circleOff: {
    left: 0,
  },
});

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

const Switch = (option, index, setRef) => (
  <_Switch key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default Switch;
