import { StyleSheet } from 'react-native';

const Utils = {};

Utils.classes = (...classes) => {
    return classes.filter(Boolean).reduce((acc, style) => {
        return { ...acc, ...StyleSheet.flatten(style) };
    }, {});
};

export default Utils;
