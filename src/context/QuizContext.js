import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {

  const [questions, setQuestions] = useState([]);

  // โหลดจาก Cloud
  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .order('created_at');

    if (!error && data) setQuestions(data);
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  // เพิ่ม
  const addQuestion = async (q, a) => {
  const { data, error } = await supabase
    .from('questions')
    .insert([{ question: q, answer: a }])
    .select();

  console.log("INSERT RESULT:", data);
  console.log("INSERT ERROR:", error);

  if (error) {
    alert("Insert error: " + error.message);
    return;
  }

  setQuestions(prev => [...prev, ...data]);
};


  // ลบ
  const deleteQuestion = async (id) => {
    await supabase.from('questions').delete().eq('id', id);
    loadQuestions();
  };

  // แก้ไข
  const updateQuestion = async (id, newQ, newA) => {
    await supabase
      .from('questions')
      .update({ question: newQ, answer: newA })
      .eq('id', id);

    loadQuestions();
  };

  return (
    <QuizContext.Provider value={{
      questions,
      addQuestion,
      deleteQuestion,
      updateQuestion,
      reload: loadQuestions
    }}>
      {children}
    </QuizContext.Provider>
  );
};
