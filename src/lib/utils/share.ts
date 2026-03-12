export function generateShareSlug(): string {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	const length = 8 + Math.floor(Math.random() * 3); // 8-10 characters
	let slug = '';
	const randomValues = new Uint8Array(length);
	crypto.getRandomValues(randomValues);
	for (let i = 0; i < length; i++) {
		slug += chars[randomValues[i] % chars.length];
	}
	return slug;
}
