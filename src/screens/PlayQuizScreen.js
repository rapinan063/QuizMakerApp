import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { QuizContext } from '../context/QuizContext';

export default function PlayQuizScreen({ navigation }) {
  const { questions } = useContext(QuizContext);

  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // ไม่มีคำถาม
  if (questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text>ยังไม่มีคำถามในคลัง</Text>
        <PrimaryButton title="กลับ" onPress={() => navigation.navigate('Home')} />
      </View>
    );
  }

const current = questions[index];

if (!current) {
  navigation.navigate('Home');
  return null;
}

  const submit = () => {
    if (!answer.trim()) {
      Alert.alert("กรุณากรอกคำตอบ");
      return;
    }

    const correct =
      answer.trim().toLowerCase() === current.answer.trim().toLowerCase();

    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);

    setShowResult(true);
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(prev => prev + 1);
      setAnswer('');
      setShowResult(false);
    } else {
      navigation.navigate('Result', { score });
    }
  };

  return (
    <View style={styles.container}>

      {/* ปุ่มออก */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← ออกเกม</Text>
      </TouchableOpacity>

      <Text style={styles.counter}>
        ข้อ {index + 1} / {questions.length}
      </Text>

      <Text style={styles.question}>{current.question}</Text>

      {!showResult && (
        <>
          <TextInput
            style={styles.input}
            value={answer}
            onChangeText={setAnswer}
            placeholder="พิมพ์คำตอบ"
          />

          <PrimaryButton title="ตอบ" onPress={submit} />
        </>
      )}

      {showResult && (
        <View style={styles.resultBox}>
          <Text style={{fontSize:22, fontWeight:'bold', color:isCorrect?'green':'red'}}>
            {isCorrect ? 'ถูกต้อง!' : 'ผิด!'}
          </Text>

          {!isCorrect && (
            <Text style={{marginTop:10}}>
              คำตอบที่ถูก: {current.answer}
            </Text>
          )}

          <PrimaryButton title="ข้อต่อไป" onPress={next} />
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',padding:20},

  backBtn:{
    position:'absolute',
    top:40,
    left:20
  },
  backText:{
    fontSize:18,
    color:'#007bff'
  },

  question:{fontSize:24,marginVertical:20},
  input:{borderWidth:1,padding:10,borderRadius:8},
  counter:{fontSize:16,color:'gray'},

  resultBox:{
    alignItems:'center',
    marginTop:20
  }
});
