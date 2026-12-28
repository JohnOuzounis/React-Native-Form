import { useSyncExternalStore } from 'react';
import DefaultLabel from '../../components/cosmetics/defaultLabel/DefaultLabel';
import InputFieldReadOnly from '../../components/inputs/inputField/InputFieldReadOnly';
import InputField from '../../components/inputs/inputField/InputField';

// Global registry, replaced (never mutated) on each registration
let registry = {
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

const listeners = new Set();

const subscribe = listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

const getSnapshot = () => registry;

const register = (kind, type, components) => {
    if (!type || !components?.component) {
        console.error('Registration failed: Type and component are required');
        return;
    }
    const current = registry[kind][type];
    if (
        current?.component === components.component &&
        current?.componentReadOnly === components.componentReadOnly
    ) {
        return;
    }
    registry = {
        ...registry,
        [kind]: { ...registry[kind], [type]: components },
    };
    listeners.forEach(listener => listener());
};

export const registerInput = (type, components) =>
    register('inputs', type, components);

export const registerCosmetic = (type, components) =>
    register('cosmetics', type, components);

export const useInputs = () =>
    useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
