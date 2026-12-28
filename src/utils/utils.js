import { StyleSheet } from 'react-native';

const Utils = {};

// flatten() merges the whole list in one pass and skips falsy entries.
Utils.classes = (...classes) => StyleSheet.flatten(classes) ?? {};

export default Utils;
