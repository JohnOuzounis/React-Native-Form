import { useState, useEffect } from 'react';
import EventEmitter from 'eventemitter3';
import DefaultLabel from '../../components/cosmetics/defaultLabel/DefaultLabel';
import InputFieldReadOnly from '../../components/inputs/inputField/InputFieldReadOnly';
import InputField from '../../components/inputs/inputField/InputField';

// Global registry object
const registry = {
    inputs: {
        text: { component: InputField, componentReadOnly: InputFieldReadOnly },
        number: {
            component: InputField,
            componentReadOnly: InputFieldReadOnly,
        },
    },
    cosmetics: {
        label: { component: DefaultLabel },
    },
};

// Event target for communication
const eventTarget = new EventEmitter();

export const registerInput = (type, components) => {
    if (!type || !components?.component) {
        console.error('Registration failed: Type and component are required');
        return;
    }
    registry.inputs[type] = components;
    eventTarget.emit('registry-change');
};

export const registerCosmetic = (type, components) => {
    if (!type || !components?.component) {
        console.error('Registration failed: Type and component are required');
        return;
    }
    registry.cosmetics[type] = components;
    eventTarget.emit('registry-change');
};

export const useInputs = () => {
    const [state, setState] = useState(() => ({ ...registry }));

    useEffect(() => {
        const handleRegistryChange = () => {
            setState({ ...registry });
        };

        eventTarget.on('registry-change', handleRegistryChange);
        return () => {
            eventTarget.off('registry-change', handleRegistryChange);
        };
    }, []);

    return {
        inputs: state.inputs,
        cosmetics: state.cosmetics,
    };
};
