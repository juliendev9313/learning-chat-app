import { View, Text, Button, StatusBar, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import HomeHeader from '../../components/HomeHeader'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import ChatList from '../../components/ChatList';
import Loading from '../../components/loading';
import { getDocs, query, where } from 'firebase/firestore';
import { usersRef } from '../../firebaseConfig';

export default function Home() {

  const { logout, user } = useAuth()
  const [users, setUsers] = useState([])

  const handleLogout = async () => {
    await logout()
  }

  useEffect(() => {
    if (user?.uid) {
      getUsers();
    }
  }, [])

  const getUsers = async () => {
    const q = query(usersRef,where('userId', '!=', user?.uid))
    const querySnapshot = await getDocs(q)
    let data = []
    querySnapshot.forEach(doc =>{
      data.push({...doc.data()})
    })
    console.log('got users :>> ', data);

    setUsers(data)
  }

  return (
    <View className="flex-1 bg-white">
      <HomeHeader />
      <StatusBar style="" />
      {
        users.length > 0 ? (
          <ChatList currentUser={user} users={users} />
        ) : (
          <View className="flex items-center" style={{ top: hp(30) }}>
            <ActivityIndicator size='large' />
          </View>
        )
      }
    </View >
  )
}