import type { ComponentType, ReactElement } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type {
    Controller,
    DefaultValues,
    FieldValues,
    UseFormProps,
    UseFormReturn,
    UseFormWatch,
} from 'react-hook-form';

/** Return `true` to pass, a string as the error message, or a falsy value to fail. */
export type ValidationRule = (
    value: any,
) => boolean | string | null | undefined;

/** Rules run in insertion order; the first failure wins. */
export type Validation = Record<string, ValidationRule>;

/** Per-field style overrides. */
export interface FieldClassNames {
    outer?: StyleProp<ViewStyle>;
    wrap?: StyleProp<ViewStyle>;
    wrapReadOnly?: StyleProp<ViewStyle>;
    label?: StyleProp<TextStyle>;
    labelReadOnly?: StyleProp<TextStyle>;
    input?: StyleProp<TextStyle>;
    inputReadOnly?: StyleProp<TextStyle>;
    inputError?: StyleProp<TextStyle>;
    inputDisabled?: StyleProp<TextStyle>;
    error?: StyleProp<TextStyle>;
}

/** Form-wide style overrides, passed as `options.styles`. */
export interface FormStyles extends FieldClassNames {
    form?: StyleProp<ViewStyle>;
}

/** One entry of `description.children`: an input or a cosmetic element. */
export interface FieldConfig<TValues extends FieldValues = FieldValues> {
    /** `'text'`, `'number'`, `'label'`, or a registered custom type. */
    type: 'text' | 'number' | 'label' | (string & {});
    /** Required for inputs. */
    name?: string;
    /** Label text of an input. */
    alias?: string;
    /** Text of a `label` element. */
    label?: string;
    validation?: Validation;
    disabled?: (watch: UseFormWatch<TValues>) => boolean;
    visible?: (watch: UseFormWatch<TValues>) => boolean;
    classNames?: FieldClassNames;
    /** Extra props are forwarded to the component. */
    [key: string]: unknown;
}

export interface FormDescription<TValues extends FieldValues = FieldValues> {
    children: FieldConfig<TValues>[];
    defaultValues?: DefaultValues<TValues>;
}

export interface UseFormOptions {
    styles?: FormStyles;
    /** Default: `'onSubmit'`. */
    mode?: UseFormProps['mode'];
    /** Default: `'onSubmit'`. */
    reValidateMode?: UseFormProps['reValidateMode'];
}

export interface FormProps {
    readOnly?: boolean;
}

export type UseFormResult<TValues extends FieldValues = FieldValues> =
    UseFormReturn<TValues> & {
        Form: (props: FormProps) => ReactElement;
        updateDescription: (
            description: Partial<FormDescription<TValues>>,
            options?: { shouldValidate?: boolean },
        ) => void;
    };

// Keeps TValues from being inferred from `defaultValues`, which may list
// only some of the fields.
type Explicit<T> = [T][T extends unknown ? 0 : never];

export function useForm<TValues extends FieldValues = FieldValues>(
    description: FormDescription<Explicit<TValues>>,
    options?: UseFormOptions,
): UseFormResult<TValues>;

/** Props received by a custom input registered with `registerInput`. */
export type InputProps<TValues extends FieldValues = FieldValues> =
    UseFormReturn<TValues> &
        Omit<FieldConfig<TValues>, 'disabled' | 'visible'> & {
            name: string;
            rules: { validate: ValidationRule };
            Label: ComponentType<{ className?: StyleProp<TextStyle> }>;
            Controller: typeof Controller;
            defaultStyles: FormStyles;
            disabled?: boolean;
            visible: boolean;
            /** Set only in read-only mode. */
            value?: any;
        };

/** Props received by a custom element registered with `registerCosmetic`. */
export type CosmeticProps = Omit<FieldConfig, 'disabled' | 'visible'> & {
    readOnly: boolean;
    defaultStyles: FormStyles;
};

/** Props received by the `label` cosmetic when it labels an input. */
export interface LabelProps {
    label?: string;
    className?: StyleProp<TextStyle>;
    defaultStyles: FormStyles;
    rules?: { validate: ValidationRule };
    required?: ValidationRule;
    readOnly?: boolean;
}

export function registerInput(
    type: string,
    components: {
        component: ComponentType<any>;
        componentReadOnly?: ComponentType<any>;
    },
): void;

export function registerCosmetic(
    type: string,
    components: { component: ComponentType<any> },
): void;
