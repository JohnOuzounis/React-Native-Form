import { useEffect } from 'react';
import useForm from '../src/hooks/useForm';

import { registerCosmetic } from '../src/providers/formRegistry/FormRegistry';
import { Button, StyleSheet, Text, View } from 'react-native';

function App() {
    useEffect(() => {
        registerCosmetic('label2', {
            component: () => <Text>BOBO</Text>,
        });
    });
    return <Test />;
}
const useDesc = () => {
    return {
        children: [
            {
                type: 'label',
                label: 'Form',
            },
            {
                type: 'text',
                name: 'input',
                alias: 'bobo',
                validation: {
                    required: value => {
                        if (value.trim() === '')
                            return 'This field is required';
                        return true;
                    },
                    minLength: value =>
                        value.length >= 5 ||
                        'Must be at least 5 characters long',
                },
                disabled: watch => {
                    const num = watch('a');

                    return num > 10;
                },
                visible: watch => {
                    return watch('a') < 10;
                },
            },
            {
                type: 'number',
                name: 'a',
                alias: 'bobsso',
            },
        ],
        defaultValues: {
            input: 'babo',
        },
    };
};

const Test = () => {
    const description = useDesc();
    const { Form, handleSubmit, watch, updateDescription } = useForm(
        description,
        { styles }
    );

    const a = watch('a');

    useEffect(() => {
        if (a) {
            description.defaultValues.input = a;
        }
        updateDescription(description);
    }, [a]);

    const onSubmit = data => {
        console.log(data);
    };

    return (
        <View
            style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'flex-start',
                paddingVertical: 20,
                paddingHorizontal: 20,
            }}
        >
            <Form />
            <Button onPress={handleSubmit(onSubmit)} title='Submit' />
        </View>
    );
};

const styles = StyleSheet.create({
    form: {
        alignSelf: 'stretch',
        gap: 5,
        marginBottom: 20,
    },
});

export default App;
