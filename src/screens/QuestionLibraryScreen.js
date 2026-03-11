import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { QuizContext } from '../context/QuizContext';

export default function QuestionLibraryScreen({ navigation }) {
  const { questions, deleteQuestion } = useContext(QuizContext);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('EditQuestion', { questionData: item })}
      activeOpacity={0.8}
    >
      <Text style={styles.q}>{item.question}</Text>
      <Text style={styles.a}>ตอบ: {item.answer}</Text>

      <TouchableOpacity
        style={styles.delete}
        onPress={(e) => {
          e.stopPropagation();
          deleteQuestion(item.id);
        }}
      >
        <Text style={{ color: 'white' }}>ลบ</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {/* ปุ่มย้อนกลับ */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← กลับ</Text>
      </TouchableOpacity>

      {/* รายการคำถาม */}
      <FlatList
        contentContainerStyle={{ paddingTop:80 }}
        data={questions}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>ยังไม่มีคำถาม</Text>}
        renderItem={renderItem}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },

  backBtn:{
    position:'absolute',
    top:40,
    left:20,
    zIndex:10
  },
  backText:{
    fontSize:18,
    color:'#007bff'
  },

  card: { backgroundColor:'#eee', padding:15, marginBottom:10, borderRadius:10 },
  q: { fontSize:18, fontWeight:'bold' },
  a: { marginTop:5 },
  delete: { marginTop:10, backgroundColor:'red', padding:8, borderRadius:8, alignItems:'center' }
});
