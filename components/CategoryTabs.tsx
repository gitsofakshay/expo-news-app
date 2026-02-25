import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type Props = {
	categories: string[]
	selected: string
	onSelect: (category: string) => void
}

export default function CategoryTabs({ categories, selected, onSelect }: Props) {
	return (
		<View style={styles.container}>
			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.scroll}
			>
				{categories.map((cat) => {
					const isSelected = cat === selected
					return (
						<TouchableOpacity
							key={cat}
							style={[styles.tab, isSelected && styles.tabActive]}
							onPress={() => onSelect(cat)}
							activeOpacity={0.75}
						>
							<Text style={[styles.tabText, isSelected && styles.tabTextActive]}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</Text>
						</TouchableOpacity>
					)
				})}
			</ScrollView>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		paddingVertical: 8,
		backgroundColor: 'transparent',
	},
	scroll: {
		paddingHorizontal: 12,
		alignItems: 'center',
	},
	tab: {
		marginRight: 10,
		paddingHorizontal: 14,
		paddingVertical: 8,
		borderRadius: 20,
		backgroundColor: '#F0F0F0',
	},
	tabActive: {
		backgroundColor: '#007AFF',
	},
	tabText: {
		color: '#333',
		fontSize: 14,
	},
	tabTextActive: {
		color: '#fff',
		fontWeight: '600',
	},
})
