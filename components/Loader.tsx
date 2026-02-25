import React from 'react'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

type Props = {
	size?: 'small' | 'large' | number
	message?: string
}

export default function Loader({ size = 'large', message }: Props) {
	return (
		<View style={styles.container}>
			<ActivityIndicator size={size as any} color="#007AFF" />
			{message ? <Text style={styles.message}>{message}</Text> : null}
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		padding: 16,
	},
	message: {
		marginTop: 8,
		color: '#555',
		fontSize: 14,
	},
})
