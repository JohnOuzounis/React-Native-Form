import React, { forwardRef } from "react";
import { Text } from "react-native";

const _Label = forwardRef(({ name, label, ...props }, ref) => {
  return (
    <Text {...props} ref={ref} accessibilityLabel={name}>
      {label}
    </Text>
  );
});

const Label = (option, index) => <_Label key={index} {...option} />;

export default Label;
