import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>QuizMaker</Text>

      <PrimaryButton
        title="สร้าง Quiz"
        onPress={() => navigation.navigate('CreateQuiz')}
      />

      <PrimaryButton
        title="เข้าเล่น Quiz"
        onPress={() => navigation.navigate('PlayQuiz')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:20 },
  title: { fontSize:32, fontWeight:'bold', textAlign:'center', marginBottom:40 }
});
