import React, { useState, useContext } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { QuizContext } from '../context/QuizContext';

export default function CreateQuizScreen({ navigation }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const { addQuestion } = useContext(QuizContext);

  const addQuestionHandler = () => {
    if (!question || !answer) return;

    addQuestion(question, answer);
    setQuestion('');
    setAnswer('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>คำถาม</Text>
      <TextInput
        style={styles.input}
        value={question}
        onChangeText={setQuestion}
        placeholder="พิมพ์คำถาม"
      />

      <Text style={styles.label}>คำตอบ</Text>
      <TextInput
        style={styles.input}
        value={answer}
        onChangeText={setAnswer}
        placeholder="พิมพ์คำตอบ"
      />

      <PrimaryButton title="เพิ่มคำถาม" onPress={addQuestionHandler} />
      <PrimaryButton title="ดูคลังคำถาม" onPress={() => navigation.navigate('Library')} />
      <PrimaryButton title="กลับหน้าแรก" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, justifyContent:'center' },
  label: { fontSize:18, marginTop:10 },
  input: { borderWidth:1, borderRadius:8, padding:10, marginTop:5 }
});
