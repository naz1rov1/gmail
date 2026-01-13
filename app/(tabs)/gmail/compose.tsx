import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'



const Compose = () => {
  return (
    <View style={styles.container}>


      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="close" size={24} color="#000" />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <MaterialIcons name="attach-file" size={22} color="#000" />
          <MaterialIcons name="send" size={22} color="#000" style={{ marginLeft: 15 }} />
          <MaterialIcons name="more-vert" size={22} color="#000" style={{ marginLeft: 15 }} />
        </View>
      </View>


      <View style={styles.row}>
        <Text style={styles.label}>Komu</Text>
        <TextInput style={styles.input} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Ot</Text>
        <TextInput
          style={styles.input}
          value="aziznazirov65@gmail.com"
          editable={false}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Tema</Text>
        <TextInput style={styles.input} />
      </View>

    
      <TextInput
        style={styles.message}
        placeholder="Напишите сообщение"
        multiline
      />
    </View>
  )
}

export default Compose

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop:0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  label: {
    width: 60,
    color: '#555',
  },
  input: {
    flex: 1,
    height: 45,
  },
  message: {
    flex: 1,
    padding: 15,
    textAlignVertical: 'top',
  },
})
