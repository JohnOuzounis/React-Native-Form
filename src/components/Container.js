import { View } from "react-native";

const Container = (map, option, index, setRef) => (
  <View key={index} style={option.style}>
    {option.children.map((child, childIndex) => {
      console.log(map[child.type]);

      const Component = map[child.type];
      return Component
        ? Component(child, `${index}-${childIndex}`, (option, el) =>
            setRef(option, el)
          )
        : null;
    })}
  </View>
);

export default Container;
