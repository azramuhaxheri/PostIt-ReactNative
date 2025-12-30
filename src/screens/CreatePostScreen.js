import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function CreatePostScreen({ navigation }) {
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePost = () => {
    if (!image) {
      alert('Please select an image!');
      return;
    }

    const newPost = {
      id: Math.random().toString(),
      user: 'Guest',
      text: caption,
      img: image,
      likes: 0,
      liked: false,
    };

    navigation.navigate('Feed', { newPost });
    setCaption('');
    setImage(null);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Post It</Text>
      </View>

      <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={{ color:'#888' }}>Tap to select an image</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Write a caption..."
        value={caption}
        onChangeText={setCaption}
        multiline
      />

      <TouchableOpacity style={styles.postButton} onPress={handlePost}>
        <Text style={styles.postText}>Post</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#fafafa' },
  header: { paddingVertical:16, backgroundColor:'#fff', alignItems:'center', borderBottomWidth:1, borderBottomColor:'#eee', marginBottom:10 },
  logo: { fontSize:28, fontWeight:'bold', color:'#FF8501' },
  imageContainer: { alignItems:'center', marginVertical:20 },
  image: { width:300, height:300, borderRadius:16 },
  placeholder: { width:300, height:300, borderRadius:16, backgroundColor:'#eee', justifyContent:'center', alignItems:'center' },
  input: { marginHorizontal:20, padding:12, backgroundColor:'#fff', borderRadius:12, fontSize:16, minHeight:100, marginBottom:20 },
  postButton: { backgroundColor:'#FF8501', marginHorizontal:20, padding:14, borderRadius:12, alignItems:'center', marginBottom:30 },
  postText: { color:'#fff', fontWeight:'bold', fontSize:16 },
});
