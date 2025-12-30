import React, { useContext } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PostsContext } from '../context/PostsContext';

const windowWidth = Dimensions.get('window').width;
const stories = [
  { id: '1', user: 'Alex', img: 'https://i.pravatar.cc/100?img=1' },
  { id: '2', user: 'Maria', img: 'https://i.pravatar.cc/100?img=2' },
  { id: '3', user: 'John', img: 'https://i.pravatar.cc/100?img=3' },
];

export default function FeedScreen() {
  const { posts, toggleLike } = useContext(PostsContext);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Post It</Text>
      </View>

      {/* Stories */}
      <View style={styles.storiesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {stories.map((story) => (
            <View key={story.id} style={styles.story}>
              <Image source={{ uri: story.img }} style={styles.storyImage} />
              <Text style={styles.storyName}>{story.user}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Posts */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.post}>
            <View style={styles.postHeader}>
              <Image source={{ uri: `https://i.pravatar.cc/100?u=${item.user}` }} style={styles.avatar} />
              <Text style={styles.username}>{item.user}</Text>
            </View>

            <Image source={{ uri: item.img }} style={styles.postImage} />

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => toggleLike(item.id)}>
                <Ionicons name={item.liked ? 'heart' : 'heart-outline'} size={28} color={item.liked ? '#FF3B30' : '#333'} />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: 15 }}>
                <Ionicons name="chatbubble-outline" size={28} color="#333" />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: 15 }}>
                <Ionicons name="share-social-outline" size={28} color="#333" />
              </TouchableOpacity>
            </View>

            <Text style={styles.likes}>{item.likes} likes</Text>
            <Text style={styles.postText}><Text style={{ fontWeight:'bold' }}>{item.user} </Text>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

// styles same as before...
