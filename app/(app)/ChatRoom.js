import { View, Text, TextInput, Pressable, Alert, Keyboard } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import Loading from '../../components/loading';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { StatusBar } from 'expo-status-bar';
import ChatRoomHeader from '../../components/ChatRoomHeader';
import MessageList from '../../components/MessageList';
import { Feather } from '@expo/vector-icons';
import CustomKeyboardView from '../../components/CustomKeyboardView';
import { useAuth } from '../../context/authContext';
import { getRoomId } from '../../utils/common';
import { Timestamp, addDoc, collection, doc, getDoc, onSnapshot, orderBy, query, setDoc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';
import { useRef } from 'react';

export default function ChatRoom() {

  const { user } = useAuth() //logged in user
  const item = useLocalSearchParams(); //second user
  const router = useRouter();
  const [messages, setMessages] = useState([])
  const textRef = useRef('')
  const inputRef = useRef(null)
  const scrollViewRef = useRef(null)

  useEffect(() => {

    createRoomIfNotExists()

    let roomId = getRoomId(user?.userId, item?.userId)
    const docRef = doc(db, 'rooms', roomId)
    const messagesRef = collection(docRef, "messages")
    const q = query(messagesRef, orderBy('createdAt', 'asc'))

    let unsub = onSnapshot(q, (snapshot) => {
      let allMessages = snapshot.docs.map(doc => {
        return doc.data()
      })
      setMessages([...allMessages])
    })

    const KeyboardDidShowListener = Keyboard.addListener('keyboardDidShow', updateScrollView)

    return () => {
      unsub
      KeyboardDidShowListener.remove()
    }

  }, [])


  const createRoomIfNotExists = async () => {
    //roomId
    let roomId = getRoomId(user?.userId, item?.userId)
    await setDoc(doc(db, 'rooms', roomId), {
      roomId,
      createdAt: Timestamp.fromDate(new Date())
    })
  }

  useEffect(() => {
    updateScrollView()
  }, [messages])

  const updateScrollView = () => {
    setTimeout(() => {
      scrollViewRef?.current?.scrollToEnd({ animated: true })
    }, 100)
  }

  const handleSendMessage = async () => {
    let message = textRef.current.trim()
    if (!message) return;
    try {
      let roomId = getRoomId(user?.userId, item?.userId)
      const docRef = doc(db, 'rooms', roomId)
      const messagesRef = collection(docRef, "messages")
      textRef.current = ""
      if (inputRef) inputRef?.current?.clear()
      const newDoc = await addDoc(messagesRef, {
        userId: user?.userId,
        text: message,
        profileUrl: user?.profileUrl,
        senderName: user?.username,
        createdAt: Timestamp.fromDate(new Date())
      })

      console.log('new message id :>> ', newDoc.id);
    } catch (e) {
      Alert.alert('Message', e.message)
    }
  }

  return (
    <CustomKeyboardView inChat={true}>
      <View className="flex-1 bg-white">
        <StatusBar style="light" />
        <ChatRoomHeader user={item} router={router} />
        <View className="h-3 border-b border-b-neutral-300" />
        <View className="flex-1 justify-between bg-bg-neutral-100 overflow-visible">
          <View className="flex-1">
            <MessageList scrollViewRef={scrollViewRef} messages={messages} currentUser={user} />
          </View>
          <View style={{ marginBottom: hp(2.7) }} className="pt-2">
            <View className="flex-row justify-between mx-3 bg-white border p-2 rounded-full pl-5 border-neutral-300">
              <TextInput
                ref={inputRef}
                onChangeText={value => textRef.current = value}
                placeholder='Type message ...'
                style={{ fontSize: hp(2) }}
                className="flex-1 pr-2"
              />
              <Pressable onPress={handleSendMessage} className="bg-neutral-200 p-2 mr-[1px] rounded-full">
                <Feather name="send" size={hp(2.7)} color="#737373" />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  )
}