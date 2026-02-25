import React from 'react';
import { Image, Linking, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Article } from '../types/news';

interface Props {
  article: Article
}

export default function ArticleCard({ article }: Props) {
  const handlePress = () => {
    Linking.openURL(article.link);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      {article.image_url && (
        <Image source={{ uri: article.image_url }} style={styles.image} />
      )}
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {article.description}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    elevation: 3,
  },
  image: {
    height: 180,
    borderRadius: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
})
