import React, { forwardRef, useImperativeHandle, useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

const _Switch = forwardRef(({ styles }, ref) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const styleToApply = styles ?? _styles;

  useImperativeHandle(ref, () => ({
    getValue() {
      return isEnabled;
    },
    setValue(value) {
      setIsEnabled(value);
    },
  }));

  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  return (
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

const Switch = (option, index, setRef) => (
  <_Switch key={index} ref={(el) => setRef(option, el)} {...option} />
);

export default Switch;
