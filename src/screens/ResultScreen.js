import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';

export default function ResultScreen({ route, navigation }) {
  const { score } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>คะแนนของคุณ</Text>
      <Text style={styles.score}>{score}</Text>

      <PrimaryButton title="กลับหน้าแรก" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',alignItems:'center'},
  title:{fontSize:28},
  score:{fontSize:50,fontWeight:'bold',marginVertical:20}
});
