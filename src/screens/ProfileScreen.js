import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, FlatList, Dimensions, ScrollView } from 'react-native';

const windowWidth = Dimensions.get('window').width;

export default function ProfileScreen() {
  const [user, setUser] = useState({
    name: 'Guest',
    avatar: 'https://i.pravatar.cc/150?u=guest',
    bio: 'Welcome to Post It!',
    followers: 120,
    following: 180,
  });

  const [posts, setPosts] = useState([
    { id: '1', img: 'https://picsum.photos/400/300?random=1' },
    { id: '2', img: 'https://picsum.photos/400/300?random=2' },
    { id: '3', img: 'https://picsum.photos/400/300?random=3' },
    { id: '4', img: 'https://picsum.photos/400/300?random=4' },
    { id: '5', img: 'https://picsum.photos/400/300?random=5' },
  ]);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.username}>{user.name}</Text>
      </View>

      {/* Profile Info */}
      <View style={styles.profileInfo}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{posts.length}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user.followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user.following}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      {/* Bio */}
      <Text style={styles.bio}>{user.bio}</Text>

      {/* Posts Grid */}
      <FlatList
        data={posts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={{ uri: item.img }} style={styles.postImage} />
        )}
        contentContainerStyle={{ paddingBottom: 50, marginTop:10 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },

  header: {
    paddingVertical: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  username: { fontSize: 28, fontWeight: 'bold', color: '#FF8501' },

  profileInfo: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: 10,
    borderRadius: 12,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  stats: { flexDirection: 'row', flex: 1, justifyContent: 'space-around' },
  stat: { alignItems: 'center' },
  statNumber: { fontWeight: 'bold', fontSize: 18 },
  statLabel: { color: '#555', marginTop: 4 },

  bio: { paddingHorizontal: 20, paddingVertical: 10, fontSize: 14, color: '#333' },

  postImage: {
    width: (windowWidth - 40) / 2,
    height: (windowWidth - 40) / 2,
    margin: 5,
    borderRadius: 12,
  },
});
