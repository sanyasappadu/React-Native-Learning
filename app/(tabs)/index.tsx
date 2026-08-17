import { Link } from "expo-router";
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link href="/onboarding" className="bg-primary text-white mt-4 rounded p-4">Go to Onboarding</Link>
      <Link href="/(auth)/sign-in" className="bg-primary text-white mt-4 rounded p-4">Go to Sign In</Link>
      <Link href="/(auth)/sign-up" className="bg-primary text-white mt-4 rounded p-4">Go to Sign Up</Link>
      <Link href="/(tabs)/subscriptions/softify" className="bg-primary text-white mt-4 rounded p-4">Spotify Subscription</Link>
      <Link href={{pathname:"/(tabs)/subscriptions/[id]", params: {id: "claude"}}} className="bg-primary text-white mt-4 rounded p-4">Claude Max Subscription</Link>
    </View>
  );
}
