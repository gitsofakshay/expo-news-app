import React, { useState } from 'react'
import {
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ArticleCard from '../components/ArticleCard'
import CategoryTabs from '../components/CategoryTabs'
import Loader from '../components/Loader'
import { categories } from '../constants/categories'
import { useNews } from '../hooks/useNews'

const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('general')
  const [searchInput, setSearchInput] = useState('')

  const { articles, loadMore, loading, refresh, search } = useNews(
    selectedCategory
  )

  const handleSearch = () => {
    if (searchInput.trim()) {
      search(searchInput.trim())
      setSearchInput('')
      Keyboard.dismiss()
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My News App</Text>

      <CategoryTabs
        categories={categories}
        selected={selectedCategory}
        onSelect={(c) => setSelectedCategory(c)}
      />

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search news..."
          style={styles.searchInput}
          value={searchInput}
          onChangeText={setSearchInput}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading && articles.length === 0 ? (
        <View style={{ flex: 1, width: '100%' }}>
          <Loader message="Loading articles..." />
        </View>
      ) : (
        <FlatList
          data={articles}
          keyExtractor={(item, index) => (item.link ? item.link : index.toString())}
          renderItem={({ item }) => <ArticleCard article={item} />}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          onRefresh={refresh}
          refreshing={loading}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f2f2f2',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
  },
  searchButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
})
