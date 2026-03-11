import React, { useState, useContext } from 'react';
import { View, TextInput, StyleSheet, Alert } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { QuizContext } from '../context/QuizContext';

export default function EditQuestionScreen({ route, navigation }) {
  const { updateQuestion } = useContext(QuizContext);

  // ป้องกัน route undefined
  const questionData = route?.params?.questionData;

  const [question, setQuestion] = useState(questionData?.question || '');
  const [answer, setAnswer] = useState(questionData?.answer || '');

  if (!questionData) {
    return null;
  }

  const save = () => {
    if (!question || !answer) {
      Alert.alert('กรอกข้อมูลไม่ครบ');
      return;
    }

    updateQuestion(questionData.id, question, answer);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={question}
        onChangeText={setQuestion}
        placeholder="แก้ไขคำถาม"
      />

      <TextInput
        style={styles.input}
        value={answer}
        onChangeText={setAnswer}
        placeholder="แก้ไขคำตอบ"
      />

      <PrimaryButton title="บันทึก" onPress={save} />
      <PrimaryButton title="ยกเลิก" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',padding:20},
  input:{borderWidth:1,borderRadius:8,padding:10,marginVertical:10}
});
