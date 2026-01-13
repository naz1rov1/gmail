import { View, Text, FlatList, ActivityIndicator, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Link } from 'expo-router';

interface Email {
  id: number;
  title: string;
  body: string;
  sender: string;
  avatar: string;
}

const GmailScreen: React.FC = () => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEmails = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
      const data = await response.json();

      const emailsWithSender: Email[] = data.map((item: any) => ({
        id: item.id,
        title: item.title,
        body: item.body,
        sender: 'Google',
        avatar: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png',
      }));

      setEmails(emailsWithSender);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching emails:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  const renderItem = ({ item }: { item: Email }) => (
    <View style={styles.emailItem}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.textContainer}>
        <Text style={styles.sender}>{item.sender}</Text>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList<Email>
        data={emails}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 80 }} 
      />

      <View style={styles.composeContainer}>
        <Link href="/(tabs)/gmail/compose">
          <View style={styles.composeButton}>
            <Text style={styles.composeText}>написать</Text>
          </View>
        </Link>
      </View>
    </View>
  );
};

export default GmailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emailItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 4,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  sender: {
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginBottom: 2,
  },
  body: {
    fontSize: 13,
    color: '#555',
  },
  composeContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  composeButton: {
    backgroundColor: '#c8dffd', 
    paddingHorizontal: 29,
    paddingVertical: 16,
    borderRadius: 20,
    elevation: 3,
  },
  composeText: {
    color: '#1a73e8',
    fontWeight: 'bold',
  },
});
