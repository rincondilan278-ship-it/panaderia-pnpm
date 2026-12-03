import React from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

import type { TextInputProps } from 'react-native';

import {
  Controller,
} from 'react-hook-form';

import type {
  Control,
  FieldValues,
  FieldPath,
} from 'react-hook-form';

import { colors, spacing, radius } from '../theme';

interface FormFieldProps<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput
> {
  control: Control<TInput, unknown, TOutput>;
  name: FieldPath<TInput>;
  label: string;
  placeholder?: string;
  keyboardType?: TextInputProps['keyboardType'];
  multiline?: boolean;
  editable?: boolean;
  maxLength?: number;
}

export default function FormField<
  TInput extends FieldValues,
  TOutput extends FieldValues = TInput
>({
  control,
  name,
  label,
  placeholder,
  keyboardType = 'default',
  multiline = false,
  editable = true,
  maxLength,
}: FormFieldProps<TInput, TOutput>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <View style={styles.container}>

          <Text style={styles.label}>
            {label}
          </Text>

          <TextInput
            ref={field.ref}
            value={String(field.value ?? '')}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder={placeholder}
            placeholderTextColor={colors.textSecondary}
            keyboardType={keyboardType}
            multiline={multiline}
            editable={editable}
            maxLength={maxLength}
            style={[
              styles.input,
              multiline && styles.textArea,
              fieldState.error && styles.inputError,
              !editable && styles.disabledInput,
            ]}
          />

          {fieldState.error && (
            <Text style={styles.errorText}>
              {fieldState.error.message}
            </Text>
          )}

        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    fontSize: 16,
    color: colors.text,
  },

  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },

  inputError: {
    borderColor: colors.danger,
    borderWidth: 2,
  },

  errorText: {
    fontSize: 12,
    color: colors.danger,
    marginTop: spacing.xs,
    fontWeight: '500',
  },

  disabledInput: {
    opacity: 0.6,
  },
});