import React, { useCallback, useRef, useState } from 'react';
import { FormProvider, useForm as useReactHookForm } from 'react-hook-form';
import Form from '../components/form/Form';

const NO_STYLES = {};

export const useForm = (description, options = {}) => {
    const {
        styles = NO_STYLES,
        mode = 'onSubmit',
        reValidateMode = 'onSubmit',
    } = options;

    const [formDescription, setFormDescription] = useState(description);
    const reactHookForm = useReactHookForm({
        defaultValues: formDescription.defaultValues,
        mode,
        reValidateMode,
        shouldFocusError: true,
        shouldUnregister: false,
    });
    const { getValues, setValue } = reactHookForm;

    const latest = useRef(null);
    latest.current = { reactHookForm, formDescription, styles };

    // One component identity for the lifetime of the hook, so inputs are
    // updated in place instead of being remounted (and losing focus).
    const [StableForm] = useState(
        () =>
            function HookForm({ readOnly = false }) {
                const current = latest.current;
                return (
                    <FormProvider {...current.reactHookForm}>
                        <Form
                            description={current.formDescription}
                            readOnly={readOnly}
                            classNames={current.styles}
                        />
                    </FormProvider>
                );
            },
    );

    const updateDescription = useCallback(
        (newDescription, { shouldValidate = false } = {}) => {
            const updated = {
                ...latest.current.formDescription,
                ...newDescription,
            };
            latest.current.formDescription = updated;
            setFormDescription(updated);

            for (const [name, value] of Object.entries(
                updated.defaultValues ?? {},
            )) {
                if (getValues(name) !== value) {
                    setValue(name, value, { shouldValidate });
                }
            }
        },
        [getValues, setValue],
    );

    return {
        ...reactHookForm,
        updateDescription,
        Form: StableForm,
    };
};

export default useForm;
