import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Alert, TextInput, FlatList, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';

export default function Index() {
  const [appState, setAppState] = useState('Login'); 
  const [userRole, setUserRole] = useState(''); 
  const [allUsers, setAllUsers] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [gameScore, setGameScore] = useState(0);
  const [targetIndex, setTargetIndex] = useState(Math.floor(Math.random() * 3));

  const nameVal = useRef('');
  const ageVal = useRef('');
  const locVal = useRef('');
  const relationVal = useRef('');

  const SECRET_ADMIN_PASS = "15632524558Gk";

  const handleGameClick = (index) => {
    if (index === targetIndex) {
      setGameScore(gameScore + 1);
      setTargetIndex(Math.floor(Math.random() * 3));
    } else {
      Alert.alert("Dikkat!", "Güneş olanı bulmaya çalış! 🌻");
    }
  };

  const handleRegister = () => {
    if (!nameVal.current || !locVal.current) { 
      Alert.alert("Eksik", "Lütfen tüm alanları doldurun."); 
      return; 
    }
    const newUser = {
      id: Math.random().toString(),
      name: nameVal.current,
      age: ageVal.current,
      location: locVal.current,
      role: userRole === 'Refakatci' ? 'Refakatçi' : 'Kullanıcı',
      detail: userRole === 'Refakatci' ? relationVal.current : selectedDisease
    };
    setAllUsers([newUser, ...allUsers]);
    setAppState('Dashboard');
  };

  // --- EKRANLAR ---

  return (
    <SafeAreaView style={styles.flex}>
      <StatusBar barStyle="dark-content" backgroundColor="#fffef0" />
      
      {appState === 'Login' && (
        <View style={styles.center}>
          <Text style={{fontSize: 70}}>🌻</Text>
          <Text style={styles.logo}>Güneş</Text>
          <Text style={styles.subTitle}>Dijital Yol Arkadaşım</Text>
          <TouchableOpacity style={[styles.btn, {backgroundColor: '#ffb300'}]} onPress={() => {setUserRole('Kullanici'); setAppState('Register');}}>
            <Text style={styles.btnText}>👤 Kullanıcı Girişi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, {backgroundColor: '#fbc02d', marginTop: 12}]} onPress={() => {setUserRole('Refakatci'); setAppState('Register');}}>
            <Text style={styles.btnText}>🛡️ Refakatçi Girişi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, {backgroundColor: '#ffa000', marginTop: 12}]} onPress={() => setAppState('AdminAuth')}>
            <Text style={styles.btnText}>⚙️ Yönetici Paneli</Text>
          </TouchableOpacity>
        </View>
      )}

      {appState === 'Register' && (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{flex: 1}}>
          <ScrollView style={styles.pad} keyboardShouldPersistTaps="always">
            <TouchableOpacity onPress={() => setAppState('Login')}><Text style={styles.backTxt}>⬅ Geri</Text></TouchableOpacity>
            <Text style={styles.sectionTitle}>Kayıt Formu 🌻</Text>
            <Text style={styles.label}>Ad Soyad:</Text>
            <TextInput style={styles.input} placeholder="İsim giriniz..." onChangeText={t => nameVal.current = t} />
            <Text style={styles.label}>Yaş:</Text>
            <TextInput style={styles.input} placeholder="Örn: 70" keyboardType="numeric" onChangeText={t => ageVal.current = t} />
            <Text style={styles.label}>📍 Konum Bilgisi:</Text>
            <TextInput style={styles.input} placeholder="Adres veya Şehir..." onChangeText={t => locVal.current = t} />
            {userRole === 'Refakatci' ? (
              <>
                <Text style={styles.label}>Yakınlık:</Text>
                <TextInput style={styles.input} placeholder="Kızı, Oğlu vb." onChangeText={t => relationVal.current = t} />
              </>
            ) : (
              <View style={styles.row}>
                {['Kalp', 'Alzheimer', 'Görme'].map(d => (
                  <TouchableOpacity key={d} style={[styles.dBtn, selectedDisease === d && styles.dBtnActive]} onPress={() => setSelectedDisease(d)}>
                    <Text style={{fontSize:11, color: selectedDisease === d ? '#fff' : '#ffb300'}}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            <TouchableOpacity style={styles.goBtn} onPress={handleRegister}><Text style={styles.btnText}>Kaydı Tamamla</Text></TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      )}

      {appState === 'Dashboard' && (
        <View style={styles.center}>
          <Text style={styles.logo}>Güneş ☀️</Text>
          <TouchableOpacity style={styles.sosBtn} onPress={() => Alert.alert("SOS", "Konumunuz Gönderildi!")}>
            <Text style={styles.sosText}>🚨 ACİL YARDIM</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.goBtn, {backgroundColor:'#4caf50'}]} onPress={() => setAppState('Game')}>
            <Text style={styles.btnText}>Zihin Egzersizi 🧩</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setAppState('Login')} style={{marginTop:30}}><Text style={{color:'#f57c00', fontWeight:'bold'}}>Sistemden Çık</Text></TouchableOpacity>
        </View>
      )}

      {appState === 'Game' && (
        <View style={styles.center}>
          <Text style={styles.sectionTitle}>Güneş Çiçeğini Bul! 🌻</Text>
          <View style={styles.row}>
            {[0, 1, 2].map((i) => (
              <TouchableOpacity key={i} onPress={() => handleGameClick(i)} style={styles.gameBox}>
                <Text style={{fontSize: 60}}>{i === targetIndex ? "🌻" : "🌼"}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.scoreText}>Puan: {gameScore}</Text>
          <TouchableOpacity style={[styles.goBtn, {marginTop: 40}]} onPress={() => {setAppState('Dashboard'); setGameScore(0);}}>
            <Text style={styles.btnText}>Egzersizi Bitir</Text>
          </TouchableOpacity>
        </View>
      )}

      {appState === 'AdminAuth' && (
        <View style={styles.center}>
          <Text style={styles.label}>Admin Şifresi:</Text>
          <TextInput style={styles.input} secureTextEntry onChangeText={setAdminPass} />
          <TouchableOpacity style={styles.goBtn} onPress={() => adminPass === SECRET_ADMIN_PASS ? setAppState('AdminPanel') : Alert.alert("Hatalı")}><Text style={styles.btnText}>Giriş</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setAppState('Login')} style={{marginTop:20}}><Text style={styles.backTxt}>Vazgeç</Text></TouchableOpacity>
        </View>
      )}

      {appState === 'AdminPanel' && (
        <View style={styles.pad}>
          <TouchableOpacity onPress={() => setAppState('Login')}><Text style={styles.backTxt}>⬅ Menü</Text></TouchableOpacity>
          <Text style={styles.sectionTitle}>Yönetici Paneli</Text>
          <FlatList
            data={allUsers}
            keyExtractor={item => item.id}
            renderItem={({item}) => (
              <View style={styles.card}>
                <View style={{flex:1}}>
                  <Text style={{fontWeight:'bold', color: '#333'}}>{item.name}</Text>
                  <Text style={{fontSize:12, color:'#666'}}>{item.role} | {item.detail}</Text>
                </View>
                <TouchableOpacity onPress={() => setAllUsers(allUsers.filter(u => u.id !== item.id))} style={styles.delBtn}>
                  <Text style={{color:'#fff'}}>SİL</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fffef0' }, // Ana arka plan rengi (Krem-Beyaz arası)
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30, backgroundColor: '#fffef0' },
  pad: { padding: 25, flex: 1, paddingTop: 60, backgroundColor: '#fffef0' },
  logo: { fontSize: 48, fontWeight: 'bold', color: '#f57c00' },
  subTitle: { fontSize: 14, color: '#ffa000', marginBottom: 30 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', color: '#ef6c00', marginBottom: 20, textAlign: 'center' },
  btn: { padding: 18, borderRadius: 25, width: '100%', alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 15, borderWidth: 1, borderColor: '#ffe082', marginBottom: 12, width: '100%', color: '#333', fontSize: 16 },
  label: { fontWeight: 'bold', color: '#f57c00', marginBottom: 5, fontSize: 14 },
  row: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 },
  dBtn: { padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#ffb300', marginHorizontal: 5, flex:1, alignItems:'center' },
  dBtnActive: { backgroundColor: '#ffb300' },
  goBtn: { backgroundColor: '#ff8f00', padding: 18, borderRadius: 20, alignItems: 'center', width: '100%' },
  sosBtn: { backgroundColor: '#e53935', width: 180, height: 180, borderRadius: 90, justifyContent: 'center', alignItems: 'center', marginBottom: 30, elevation: 10 },
  sosText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 15, marginBottom: 10, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 6, borderLeftColor: '#ffb300' },
  delBtn: { backgroundColor: '#ff5252', padding: 10, borderRadius: 10 },
  backTxt: { color: '#f57c00', fontWeight: 'bold', marginBottom: 15 },
  gameBox: { marginHorizontal: 10, padding: 10, borderRadius: 20, backgroundColor: '#fff' },
  scoreText: { fontSize: 22, fontWeight: 'bold', color: '#f57c00', marginTop: 20 }
});