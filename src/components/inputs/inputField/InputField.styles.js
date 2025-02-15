import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    label: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'stretch',
    },
    input: {
        alignSelf: 'stretch',
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: 'black',

        outline: 'none',
    },
    inputReadOnly: {
        flexDirection: 'row',
        borderWidth: 0,
        borderColor: 'transparent',
    },
    labelReadOnly: {
        alignSelf: 'center',
    },
});

export default styles;
