import { Stack } from "expo-router";

const GmailLayout = () => {
  return (
    <Stack >
      <Stack.Screen options={{ headerShown: false }} name="index" />
      <Stack.Screen name="compose" options={{presentation:'modal', headerShown: false,}} />
    </Stack> 
  );
};

export default GmailLayout;