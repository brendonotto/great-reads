export type FormErrors = Record<string, string | null>;

export function validateRequired(value: string | null | undefined, fieldName: string): string | null {
	if (!value || value.trim() === '') {
		return `${fieldName} is required`;
	}
	return null;
}

export function validateMinLength(
	value: string | null | undefined,
	min: number,
	fieldName: string
): string | null {
	if (!value || value.length < min) {
		return `${fieldName} must be at least ${min} characters`;
	}
	return null;
}
